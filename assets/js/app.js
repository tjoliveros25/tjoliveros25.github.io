/* Renders the site from content.js and runs the boot intro + terminal. */
(function () {
  "use strict";
  var S = window.SITE;
  var $ = function (sel) { return document.querySelector(sel); };
  var esc = function (s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var email = function () { return S.links.emailUser + "@" + S.links.emailDomain; };
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage unavailable */ } }
  };

  var ICONS = {
    github: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.12 2.06 2.06 0 010 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h20a2 2 0 012 2v12a2 2 0 01-2 2H2a2 2 0 01-2-2V6a2 2 0 012-2zm0 2v.5l10 6.25L22 6.5V6H2zm20 2.86l-10 6.25L2 8.86V18h20V8.86z"/></svg>'
  };

  var tags = function (list) {
    return list && list.length ? '<ul class="tags">' + list.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "";
  };
  var ext = function (href, label, cls) {
    return '<a class="btn ' + (cls || "btn-ghost") + ' btn-sm" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + esc(label) + " ↗</a>";
  };

  // Optional "LinkedIn post" button: shows only when an item has a post URL in content.js
  var post = function (x) {
    return x.post ? '<div class="links">' + ext(x.post, "LinkedIn post") + "</div>" : "";
  };

  /* ---------------- Render ---------------- */
  function render() {
    document.querySelectorAll("[data-bind]").forEach(function (el) { el.textContent = S[el.getAttribute("data-bind")]; });

    $("#status").innerHTML =
      'STATUS: <span class="live">' + esc(S.status.label.toUpperCase()) + "</span><br>" +
      "CURRENT OPS: " + S.status.currentOps.map(esc).join(" · ");

    $("#social").innerHTML = $("#social-top").innerHTML =
      '<li><a href="' + esc(S.links.github) + '" target="_blank" rel="noopener noreferrer" aria-label="GitHub">' + ICONS.github + "</a></li>" +
      '<li><a href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">' + ICONS.linkedin + "</a></li>" +
      '<li><a href="#contact" class="js-email" aria-label="Email">' + ICONS.mail + "</a></li>";

    var resumeBtn = S.links.resume ? '<a class="btn btn-primary btn-sm" href="' + esc(S.links.resume) + '" target="_blank" rel="noopener">View resume</a>' : "";
    $("#about-body").innerHTML =
      '<div class="prose reveal">' + S.about.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
      '<div class="facts reveal">' + S.facts.map(function (f) {
        return '<div class="fact"><div class="k">' + esc(f.k) + '</div><div class="v">' + esc(f.v) + "</div></div>";
      }).join("") + "</div>" +
      '<div class="callout reveal"><p>Interested in working together? I\'d love to talk.</p><div class="actions">' + resumeBtn +
      '<a class="btn btn-ghost btn-sm" href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener noreferrer">Connect on LinkedIn ↗</a></div></div>' +
      '<button type="button" class="term-hint reveal js-open-term" aria-label="Open the terminal">' +
      '<span class="t-green">guest@oliveros:~$</span> <span class="hint-text">press <kbd>`</kbd> or click here to open the terminal</span>' +
      '<span class="hint-text-touch">tap here to open the terminal</span><span class="cursor"></span></button>';

    $("#experience-list").innerHTML = S.experience.map(function (x) {
      return '<article class="card reveal"><div class="when">' + esc(x.when) + "</div><div><h3>" + esc(x.role) + '</h3><p class="org">' + esc(x.org) + "</p>" +
        "<ul>" + x.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("") + "</ul>" + tags(x.tags) + post(x) + "</div></article>";
    }).join("");

    $("#research-list").innerHTML = S.research.map(function (r) {
      return '<article class="panel reveal"><h3>' + esc(r.title) + '</h3><p class="org">' + esc(r.org) + "</p><p>" + esc(r.text) + "</p>" + tags(r.tags) + post(r) + "</article>";
    }).join("");

    $("#project-list").innerHTML = S.projects.map(function (p) {
      var rel = p.related || [];
      var links = (p.demo ? ext(p.demo, "Live demo", "btn-primary") : "") + (p.code ? ext(p.code, "View code") : "") +
        rel.map(function (r) { return ext(r.url, r.label); }).join("") + (p.post ? ext(p.post, "LinkedIn post") : "");
      return '<article class="card reveal"><div class="when">' + esc(p.when) + "</div><div><h3>" + esc(p.name) + "</h3>" +
        (p.award ? '<p class="award">🏆 ' + esc(p.award) + "</p>" : "") + '<p class="text">' + esc(p.text) + "</p>" +
        rel.filter(function (r) { return r.note; }).map(function (r) { return '<p class="related">↳ ' + esc(r.note) + "</p>"; }).join("") +
        tags(p.tags) + '<div class="links">' + links + "</div></div></article>";
    }).join("");

    $("#competition-list").innerHTML = (S.competitions || []).map(function (x) {
      var btns = (x.link ? ext(x.link, x.linkLabel || "Open") : "") + (x.post ? ext(x.post, "LinkedIn post") : "");
      return '<article class="panel score reveal"><div class="score-head"><div class="result"><span class="num">' + esc(x.result) + "</span>" +
        (x.resultNote ? '<span class="note">' + esc(x.resultNote) + "</span>" : "") + "</div>" +
        '<div><h3>' + esc(x.name) + '</h3><p class="org">' + esc(x.org) + " · " + esc(x.when) + '</p><p class="role">' + esc(x.role) + "</p></div></div>" +
        "<p>" + esc(x.text) + "</p>" + tags(x.tags) + (btns ? '<div class="links">' + btns + "</div>" : "") + "</article>";
    }).join("");

    var V = S.viceroy;
    $("#viceroy").innerHTML = V ? '<article class="panel series reveal"><div class="series-head"><div><h3>' + esc(V.title) + '</h3><p class="org">' + esc(V.team) + "</p></div>" +
      '<div class="series-count"><span class="num">' + V.chapters.filter(function (ch) { return !ch.milestone; }).length + '</span><span class="note">competitions</span></div></div>' +
      "<p>" + esc(V.text) + '</p><ol class="timeline">' + V.chapters.map(function (ch) {
        if (ch.milestone) return '<li class="milestone"><span class="t-when">' + esc(ch.when) + '</span><span class="t-name">' + esc(ch.name) + "</span>" +
          '<span class="t-res ms">★ ' + esc(ch.result) + "</span></li>";
        var placed = /\d/.test(ch.result);
        return '<li><span class="t-when">' + esc(ch.when) + '</span><span class="t-name">' + esc(ch.name) + (ch.detail ? '<small>' + esc(ch.detail) + "</small>" : "") + "</span>" +
          '<span class="t-res ' + (placed ? "placed" : "") + '">' + (placed ? "" : "✓ ") + esc(ch.result) + "</span></li>";
      }).join("") + "</ol>" + post(V) + "</article>" : "";

    $("#leadership-list").innerHTML = S.leadership.map(function (l) {
      return '<article class="card reveal"><div class="when">' + esc(l.when) + "</div><div><h3>" + esc(l.role) + '</h3><p class="org">' + esc(l.org) + '</p><p class="text">' + esc(l.text) + "</p>" + post(l) + "</div></article>";
    }).join("");

    $("#skills-body").innerHTML =
      '<div class="skill-grid">' + S.skills.map(function (g) {
        return '<div class="panel reveal"><h3>' + esc(g.group) + "</h3><ul>" + g.items.map(function (i) { return "<li>" + esc(i) + "</li>"; }).join("") + "</ul></div>";
      }).join("") + "</div>" +
      '<div class="sub-row"><h3 class="sub">Certifications &amp; badges</h3>' + (S.links.credly ? ext(S.links.credly, "Verify on Credly") : "") + "</div>" +
      '<div class="reveal">' + S.certs.map(function (c) {
        var done = c.state === "done";
        return '<div class="cert"><span class="badge ' + (done ? "done" : "progress") + '">' + (done ? "✓ EARNED" : "IN PROGRESS") + "</span>" +
          '<span class="cert-name">' + esc(c.name) + (c.issuer ? ' <span class="issuer">· ' + esc(c.issuer) + "</span>" : "") + "</span>" +
          (c.credly && S.links.credly ? '<a class="credly" href="' + esc(S.links.credly) + '" target="_blank" rel="noopener noreferrer" title="Verified on Credly">Credly</a>' : "") +
          '<span class="when2">' + esc(c.when) + "</span></div>";
      }).join("") + "</div>" +
      '<h3 class="sub">Honors &amp; awards</h3><ul class="plain reveal">' + S.honors.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>" +
      '<h3 class="sub">Events &amp; presentations</h3><ul class="plain reveal">' + S.events.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>";

    $("#contact-body").innerHTML =
      '<div class="contact-box reveal"><p>The best way to reach me is email or LinkedIn. I\'m happy to talk about internships, research, cyber competitions, or AFROTC.</p>' +
      '<div class="actions"><a class="btn btn-primary js-email" href="#contact">Email me</a>' +
      '<a class="btn btn-ghost" href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>' +
      '<a class="btn btn-ghost" href="' + esc(S.links.github) + '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
      (S.links.credly ? '<a class="btn btn-ghost" href="' + esc(S.links.credly) + '" target="_blank" rel="noopener noreferrer">Credly ↗</a>' : "") + "</div></div>";

    document.addEventListener("click", function (e) {
      if (e.target.closest(".js-open-term")) { $("#term-open").click(); return; }
      var a = e.target.closest(".js-email");
      if (!a) return;
      e.preventDefault();
      window.location.href = "mailto:" + email();
    });
  }

  /* ---------------- Page behaviour ---------------- */
  function pageBehaviour() {
    // Scroll reveal
    var items = document.querySelectorAll(".reveal");
    if (!reduceMotion && "IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("shown"); io.unobserve(en.target); } });
      }, { rootMargin: "0px 0px -8% 0px" });
      items.forEach(function (el) { io.observe(el); });
    } else {
      items.forEach(function (el) { el.classList.add("shown"); });
    }

    // Active nav link
    var links = {};
    document.querySelectorAll("[data-nav]").forEach(function (a) { var k = a.getAttribute("data-nav"); (links[k] = links[k] || []).push(a); });
    if ("IntersectionObserver" in window) {
      var nav = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          Object.keys(links).forEach(function (k) { links[k].forEach(function (a) { a.classList.remove("active"); }); });
          var id = en.target.id === "contact" ? "skills" : en.target.id;
          (links[id] || []).forEach(function (a) { a.classList.add("active"); });
        });
      }, { rootMargin: "-40% 0px -55% 0px" });
      document.querySelectorAll("section[id]").forEach(function (s) { nav.observe(s); });
    }

    // Header: show the slim bar once the big name has scrolled off the first screen
    var heroName = $("#hero-name"), top = $("#to-top");
    function onScroll() {
      var past = heroName.getBoundingClientRect().bottom < 0;
      document.body.classList.toggle("scrolled", past);
      top.classList.toggle("visible", window.scrollY > 600);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    onScroll();
    top.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }); $("#main").focus({ preventScroll: true }); });
  }

  function goTo(id) {
    var el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", "#" + id);
  }

  /* ---------------- ASCII banner ---------------- */
  var ASCII = [
    "████████╗     ██╗ ██████╗ ██╗     ██╗██╗   ██╗███████╗██████╗  ██████╗ ███████╗",
    "╚══██╔══╝     ██║██╔═══██╗██║     ██║██║   ██║██╔════╝██╔══██╗██╔═══██╗██╔════╝",
    "   ██║        ██║██║   ██║██║     ██║██║   ██║█████╗  ██████╔╝██║   ██║███████╗",
    "   ██║   ██   ██║██║   ██║██║     ██║╚██╗ ██╔╝██╔══╝  ██╔══██╗██║   ██║╚════██║",
    "   ██║   ╚█████╔╝╚██████╔╝███████╗██║ ╚████╔╝ ███████╗██║  ██║╚██████╔╝███████║",
    "   ╚═╝    ╚════╝  ╚═════╝ ╚══════╝╚═╝  ╚═══╝  ╚══════╝╚═╝  ╚═╝ ╚═════╝ ╚══════╝"
  ].join("\n");

  /* ---------------- Boot intro ---------------- */
  function bootIntro(done) {
    var boot = $("#boot");
    if (!document.documentElement.classList.contains("will-boot")) { boot.remove(); done(); return; }
    store.set("tj-intro-seen", "1");
    document.body.classList.add("booting");
    var out = $("#boot-out");
    var finished = false;
    var timers = [];
    var P = '<span class="t-green">guest@oliveros:~$</span> ';

    function finish() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      boot.classList.add("opening");
      document.body.classList.remove("booting");
      document.documentElement.classList.remove("will-boot");
      setTimeout(function () { boot.remove(); }, 900);
      window.removeEventListener("keydown", finish);
      done();
    }
    $("#boot-skip").addEventListener("click", finish);
    boot.addEventListener("click", finish);
    window.addEventListener("keydown", finish);

    // [delay before step, html to append, characters to type (optional)]
    var steps = [
      [150, P, "whoami"],
      [140, '\n<span class="t-white">' + esc(S.name) + "</span><span class=\"t-dim\"> · " + esc(S.title) + "</span>\n"],
      [160, P, "cat mission.txt"],
      [120, '\n<span class="t-dim">secure systems · lead teams · build tools</span>\n'],
      [160, P, "./open_briefing.sh"],
      [140, '\n<span class="t-amber">[ ok ]</span> loading profile, experience, projects…\n'],
      [260, '<span class="t-amber">[ ok ]</span> opening mission briefing <span class="cursor"></span>']
    ];
    var html = "";
    var i = 0;
    function next() {
      if (finished) return;
      if (i >= steps.length) { timers.push(setTimeout(finish, 450)); return; }
      var st = steps[i++];
      timers.push(setTimeout(function () {
        html += st[1];
        out.innerHTML = html;
        if (!st[2]) { next(); return; }
        var c = 0;
        (function type() {
          if (finished) return;
          if (c < st[2].length) {
            out.innerHTML = html + '<span class="t-white">' + esc(st[2].slice(0, ++c)) + '</span><span class="cursor"></span>';
            timers.push(setTimeout(type, 28));
          } else {
            html += '<span class="t-white">' + esc(st[2]) + "</span>";
            out.innerHTML = html;
            next();
          }
        })();
      }, st[0]));
    }
    next();
  }

  /* ---------------- Terminal overlay ---------------- */
  function terminal() {
    var overlay = $("#term"), out = $("#term-out"), input = $("#term-cmd"), form = $("#term-form");
    var opener = null, history = [], hIdx = 0, greeted = false;
    var line = function (h) { out.insertAdjacentHTML("beforeend", "<div>" + h + "</div>"); out.scrollTop = out.scrollHeight; };
    var jump = function (id, label) { return '<a href="#' + id + '" data-jump="' + id + '">→ ' + esc(label) + "</a>"; };
    var SECTIONS = ["about", "experience", "research", "projects", "competitions", "leadership", "skills", "contact"];

    var C = {
      help: function () {
        line('<span class="t-amber">Available commands</span>');
        [["whoami", "who I am"], ["ls", "list sections"], ["about", "mission & quick facts"], ["experience", "where I've worked"], ["research", "lab research"],
         ["projects", "things I've built"], ["competitions", "cyber competitions (alias: ctf)"], ["leadership", "AFROTC & leadership"], ["skills", "skills & certifications"], ["contact", "how to reach me"],
         ["cd &lt;section&gt;", "jump to a section"], ["resume", "view resume"], ["clear", "clear the screen"], ["exit", "close the terminal"]]
          .forEach(function (r) { line('  <span class="t-white">' + r[0] + "</span>" + "&nbsp;".repeat(Math.max(2, 18 - r[0].replace(/&[a-z]+;/g, "_").length)) + '<span class="t-dim">' + r[1] + "</span>"); });
      },
      whoami: function () { line('<span class="t-white">' + esc(S.name) + "</span> · " + esc(S.title)); line('<span class="t-dim">' + esc(S.tagline) + "</span>"); },
      ls: function () { line(SECTIONS.map(function (s) { return '<span class="t-blue">' + s + "/</span>"; }).join("  ")); },
      about: function () { S.facts.forEach(function (f) { line('<span class="t-dim">' + esc(f.k) + ":</span> " + esc(f.v)); }); line(jump("about", "open Mission")); },
      experience: function () { S.experience.forEach(function (x) { line('<span class="t-amber">' + esc(x.when) + "</span>  " + esc(x.role) + ' <span class="t-dim">@ ' + esc(x.org.split(" · ")[0]) + "</span>"); }); line(jump("experience", "open Experience")); },
      research: function () { S.research.forEach(function (r) { line('<span class="t-blue">▸</span> ' + esc(r.title)); }); line(jump("research", "open Research")); },
      projects: function () {
        S.projects.forEach(function (p) {
          var first = p.text.split(". ")[0].replace(/\.$/, "") + ".";
          line('<span class="t-blue">' + esc(p.name.toLowerCase().replace(/\s+/g, "-")) + "/</span>  " + '<span class="t-dim">' + esc(first) + "</span>");
        });
        line(jump("projects", "open Projects"));
      },
      leadership: function () { S.leadership.forEach(function (l) { line('<span class="t-amber">' + esc(l.when) + "</span>  " + esc(l.org)); }); line(jump("leadership", "open Leadership")); },
      skills: function () {
        S.skills.forEach(function (g) { line('<span class="t-white">' + esc(g.group) + ":</span> " + g.items.map(esc).join(", ")); });
        S.certs.forEach(function (c) { line((c.state === "done" ? '<span class="t-green">[✓]</span> ' : '<span class="t-amber">[…]</span> ') + esc(c.name)); });
        line(jump("skills", "open Skills & Certs"));
      },
      certs: function () { C.skills(); },
      contact: function () {
        line('<span class="t-dim">email:</span>    <a href="mailto:' + esc(email()) + '">' + esc(email()) + "</a>");
        line('<span class="t-dim">linkedin:</span> <a href="' + esc(S.links.linkedin) + '" target="_blank" rel="noopener noreferrer">' + esc(S.links.linkedin.replace("https://www.", "")) + "</a>");
        line('<span class="t-dim">github:</span>   <a href="' + esc(S.links.github) + '" target="_blank" rel="noopener noreferrer">' + esc(S.links.github.replace("https://", "")) + "</a>");
        if (S.links.credly) line('<span class="t-dim">credly:</span>   <a href="' + esc(S.links.credly) + '" target="_blank" rel="noopener noreferrer">' + esc(S.links.credly.replace("https://www.", "")) + "</a>");
      },
      resume: function () {
        if (S.links.resume) { line("opening resume…"); window.open(S.links.resume, "_blank", "noopener"); }
        else { line('<span class="t-dim">Resume available on request.</span> Try <span class="t-white">contact</span>.'); }
      },
      cd: function (arg) {
        var id = (arg || "").replace(/\/$/, "").toLowerCase();
        if (id === "mission") id = "about";
        if (id === "certs") id = "skills";
        if (SECTIONS.indexOf(id) === -1) { line("cd: no such section: " + esc(arg || "") + '. Try <span class="t-white">ls</span>.'); return; }
        close(); goTo(id);
      },
      competitions: function () {
        (S.competitions || []).forEach(function (x) {
          line('<span class="t-green">[' + esc(x.result) + "]</span> " + '<span class="t-white">' + esc(x.name) + "</span>" + ' <span class="t-dim">· ' + esc(x.role) + " · " + esc(x.when) + "</span>");
        });
        if (S.viceroy) {
          line('<span class="t-white">' + esc(S.viceroy.title) + '</span> <span class="t-dim">· ' + esc(S.viceroy.team.split(" · ")[0]) + "</span>");
          S.viceroy.chapters.forEach(function (ch) { if (ch.milestone) { line('  <span class="t-dim">' + esc(ch.when) + '</span>  <span class="t-amber">★ ' + esc(ch.name) + "</span>"); return; } line('  <span class="t-dim">' + esc(ch.when) + "</span>  " + esc(ch.name) + "  " + (/\d/.test(ch.result) ? '<span class="t-green">[' + esc(ch.result) + "]</span>" : '<span class="t-dim">[✓]</span>')); });
        }
        line(jump("competitions", "open Competitions"));
      },
      sudo: function () { line('<span class="t-dim">guest is not in the sudoers file. This incident will be reported.</span>'); },
      clear: function () { out.innerHTML = ""; },
      exit: function () { close(); }
    };
    C.mission = C.about; C.ctf = C.competitions; C.cat = function (a) { if (/resume/.test(a || "")) C.resume(); else if (C[(a || "").replace(/\.\w+$/, "")]) C[(a || "").replace(/\.\w+$/, "")](); else line("cat: " + esc(a || "") + ": No such file"); };

    function run(raw) {
      var cmd = raw.trim();
      line('<span class="t-green">guest@oliveros:~$</span> <span class="t-white">' + esc(cmd) + "</span>");
      if (!cmd) return;
      history.push(cmd); hIdx = history.length;
      var parts = cmd.split(/\s+/), name = parts[0].toLowerCase(), arg = parts.slice(1).join(" ");
      if (Object.prototype.hasOwnProperty.call(C, name)) C[name](arg);
      else line(esc(name) + ': command not found. Type <span class="t-white">help</span>.');
    }

    function setMode(mode) {   // "", "min" or "max"
      overlay.classList.toggle("min", mode === "min");
      overlay.classList.toggle("max", mode === "max");
      overlay.setAttribute("aria-modal", mode === "min" ? "false" : "true");
      $("#term-yellow").setAttribute("aria-label", mode === "min" ? "Restore terminal" : "Minimize terminal");
      $("#term-green").setAttribute("aria-label", mode === "max" ? "Restore terminal size" : "Maximize terminal");
      document.body.style.overflow = mode === "min" || overlay.hidden ? "" : "hidden";
      if (mode !== "min") setTimeout(function () { input.focus(); }, 30);
    }
    var isMin = function () { return !overlay.hidden && overlay.classList.contains("min"); };

    function open() {
      if (isMin()) { setMode(""); return; }
      opener = document.activeElement;
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
      if (!greeted) {
        greeted = true;
        out.innerHTML = '<span class="t-ascii">' + esc(ASCII) + "</span>";
        line('<span class="t-dim">' + esc(S.title) + "</span>");
        line('<span class="t-dim">Type</span> <span class="t-amber">help</span> <span class="t-dim">or click a command below. Esc closes.</span>');
        line("&nbsp;");
      }
      setTimeout(function () { input.focus(); }, 30);
    }
    function close() {
      overlay.classList.remove("min", "max");
      overlay.hidden = true;
      document.body.style.overflow = "";
      if (opener && opener.focus) opener.focus();
    }

    $("#term-chips").innerHTML = ["help", "whoami", "projects", "competitions", "experience", "research", "skills", "contact", "exit"]
      .map(function (c) { return '<button type="button" data-cmd="' + c + '">' + c + "</button>"; }).join("");
    $("#term-chips").addEventListener("click", function (e) { var b = e.target.closest("[data-cmd]"); if (b) { run(b.getAttribute("data-cmd")); input.focus(); } });
    out.addEventListener("click", function (e) { var a = e.target.closest("[data-jump]"); if (a) { e.preventDefault(); close(); goTo(a.getAttribute("data-jump")); } });
    form.addEventListener("submit", function (e) { e.preventDefault(); run(input.value); input.value = ""; });
    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowUp" && hIdx > 0) { e.preventDefault(); input.value = history[--hIdx]; }
      else if (e.key === "ArrowDown") { e.preventDefault(); hIdx = Math.min(history.length, hIdx + 1); input.value = history[hIdx] || ""; }
      else if (e.key === "Tab") {
        e.preventDefault();
        var v = input.value.toLowerCase(), m = Object.keys(C).filter(function (k) { return k.indexOf(v) === 0; });
        if (v && m.length === 1) input.value = m[0] + " ";
        else if (v && m.length > 1) line('<span class="t-dim">' + m.join("  ") + "</span>");
      }
    });
    $("#term-open").addEventListener("click", open);
    $("#term-close").addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    $("#term-red").addEventListener("click", function (e) { e.stopPropagation(); close(); });
    $("#term-yellow").addEventListener("click", function (e) { e.stopPropagation(); setMode(isMin() ? "" : "min"); });
    $("#term-green").addEventListener("click", function (e) { e.stopPropagation(); setMode(overlay.classList.contains("max") ? "" : "max"); });
    // When minimized, clicking anywhere on the bar brings the terminal back
    $("#term-bar").addEventListener("click", function (e) { if (isMin() && !e.target.closest("button")) setMode(""); });
    document.addEventListener("keydown", function (e) {
      if (isMin()) {
        var typing2 = /input|textarea|select/i.test(document.activeElement.tagName);
        if (e.key === "`" && !typing2) { e.preventDefault(); setMode(""); }
        return;
      }
      if (!overlay.hidden) {
        if (e.key === "Escape") close();
        if (e.key === "Tab" && e.target !== input) { e.preventDefault(); input.focus(); }
        return;
      }
      var typing = /input|textarea|select/i.test(document.activeElement.tagName);
      if (e.key === "`" && !typing && !document.body.classList.contains("booting")) { e.preventDefault(); open(); }
    });
  }

  render();
  bootIntro(function () { pageBehaviour(); });
  terminal();
})();
