(function () {
  "use strict";
  var I = window.I18N;
  var CFG = window.PRIVTEACH_CONFIG || {};
  var KEY = "privteach-lang";
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var lang = "en";
  try { if (localStorage.getItem(KEY) === "he") lang = "he"; } catch (e) {}
  if (/[?&]lang=he/.test(location.search)) lang = "he";

  function T() { return I[lang]; }
  function get(path) { return path.split(".").reduce(function (o, k) { return o == null ? o : o[k]; }, T()); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function sup(s) { return esc(s).replace(/\^\{([^}]*)\}/g, "<sup>$1</sup>").replace(/_\{([^}]*)\}/g, "<sub>$1</sub>"); }
  // `math` -> LTR isolated chip
  function fmt(s) { return String(s).split("`").map(function (p, i) { return i % 2 ? '<bdi class="m" dir="ltr">' + sup(p) + "</bdi>" : esc(p); }).join(""); }
  function $(id) { return document.getElementById(id); }
  function h(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var markHTML = '<span class="mark live"><span></span></span>';

  /* ---------- app logos ----------
     Put each product's official logo file in assets/logos/<key>.svg (or .png and change EXT).
     Until a file is there, a simple labelled badge shows instead. */
  var LOGOS = {
    lyx: { name: "LyX", glyph: '<path d="M7 3h7l5 5v13H7z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 3v5h5M10 13h6M10 17h4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    overleaf: { name: "Overleaf", glyph: '<path d="M9 5c-2 0-3 1-3 3v2c0 1-1 2-2 2 1 0 2 1 2 2v2c0 2 1 3 3 3M15 5c2 0 3 1 3 3v2c0 1 1 2 2 2-1 0-2 1-2 2v2c0 2-1 3-3 3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' },
    goodnotes: { name: "GoodNotes", glyph: '<path d="M5 19l3-1 10-10-2-2L6 16z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M14 8l2 2" stroke="currentColor" stroke-width="1.8"/>' },
    notability: { name: "Notability", glyph: '<rect x="5" y="4" width="14" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M9 9h6M9 13h6M9 17h3" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>' }
  };
  var EXT = ".svg";
  function logo(key) {
    var L = LOGOS[key]; if (!L) return "";
    return '<span class="lg lg-' + key + '" title="' + L.name + '"><img src="assets/logos/' + key + EXT + '" alt="' + L.name + '" onerror="this.remove()"><svg class="lg-fb" viewBox="0 0 24 24" aria-hidden="true">' + L.glyph + "</svg></span>";
  }
  function paintLogos(root) { (root || document).querySelectorAll("[data-logo]").forEach(function (el) { if (!el.dataset.done) { el.innerHTML = logo(el.dataset.logo); el.dataset.done = "1"; } }); }

  /* ---------- static text ---------- */
  function applyText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "he" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) { var v = get(el.dataset.i18n); if (v != null) el.textContent = v; });
    document.querySelectorAll("[data-i18n-fmt]").forEach(function (el) { var v = get(el.dataset.i18nFmt); if (v != null) el.innerHTML = fmt(v); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { var v = get(el.dataset.i18nAria); if (v != null) el.setAttribute("aria-label", v); });
    document.querySelectorAll("[data-i18n-ph]").forEach(function (el) { var v = get(el.dataset.i18nPh); if (v != null) el.placeholder = v; });
    document.querySelectorAll(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    var parts = $("hero-parts"); parts.innerHTML = "";
    T().hero.parts.forEach(function (p, i) { var li = h("li", i === 1 ? "cur" : "", "<span>" + (i + 1) + ".</span><span>" + fmt(p) + "</span>"); parts.appendChild(li); });
  }

  /* ---------- hero handwriting ---------- */
  function heroLines() {
    var box = $("hero-lines"); box.innerHTML = "";
    ["f'(x) = 3x^{2} − 12x + 9", "3(x^{2} − 4x + 3) = 0", "(x − 1)(x + 3) = 0"].forEach(function (l, i) {
      var d = h("div", reduced ? "" : "write", sup(l)); d.style.animationDelay = (0.3 + i * 0.75) + "s"; box.appendChild(d);
    });
  }

  /* ---------- WHY: looping animated player ---------- */
  var surface = "lyx";
  var L1 = {
    lyx: ["u = x,   du = dx", "dv = e^{2x} dx", "v =", "v = ½ e^{2x}"],
    overleaf: ["u = x, \\quad du = dx", "dv = e^{2x}\\,dx", "v =", "v = \\tfrac{1}{2} e^{2x}"],
    ipad: ["u = x,   du = dx", "dv = e^{2x} dx", "v =", "v = ½ e^{2x}"]
  };
  var L2 = {
    lyx: ["y = y_{0} + v_{0}t − ½gt^{2}", "0 = 15 + 20t + 5t^{2}", "t^{2} + 4t + 3 = 0", "t = −1,  t = −3", "0 = 15 + 20t − 5t^{2}"],
    overleaf: ["y = y_0 + v_0 t - \\tfrac{1}{2} g t^2", "0 = 15 + 20t + 5t^2", "t^2 + 4t + 3 = 0", "t = -1, \\; t = -3", "0 = 15 + 20t - 5t^2"],
    ipad: ["y = y_{0} + v_{0}t − ½gt^{2}", "0 = 15 + 20t + 5t^{2}", "t^{2} + 4t + 3 = 0", "t = −1,  t = −3", "0 = 15 + 20t − 5t^{2}"]
  };
  var LOOP = 30, SC = [0, 16];
  // timeline: [start second, frame]
  var FRAMES = [
    [0, { sc: 0, n: 0, cap: 0 }], [0.6, { sc: 0, n: 1, cap: 0 }], [1.5, { sc: 0, n: 2, cap: 0 }], [2.4, { sc: 0, n: 3, caret: 2, cap: 0 }],
    [3.6, { sc: 0, n: 3, chat: 1, cap: 1 }],
    [6.2, { sc: 0, n: 3, chat: 2, cap: 1 }],
    [7.8, { sc: 0, n: 3, chat: 3, cap: 1 }],
    [8.8, { sc: 0, n: 3, chat: 4, cap: 1 }],
    [9.6, { sc: 0, n: 3, caret: 2, hint: 1, cap: 2 }],
    [12.8, { sc: 0, n: 3, fix: 1, hint: 1, done: 1, cap: 3 }],
    [16, { sc: 1, n: 0, cap: 4 }], [16.6, { sc: 1, n: 1, cap: 4 }], [17.5, { sc: 1, n: 2, cap: 4 }], [18.4, { sc: 1, n: 3, cap: 4 }], [19.3, { sc: 1, n: 4, cap: 4 }],
    [20.4, { sc: 1, n: 4, err: 1, doom: 1, cap: 5 }],
    [23.6, { sc: 1, n: 2, err: 1, caret: 1, hint: 2, cap: 6 }],
    [26.8, { sc: 1, n: 2, fix: 2, hint: 2, done: 1, cap: 7 }]
  ];
  var pl = { t: 0, playing: !reduced, last: 0, key: "", prev: null };
  function frameAt(t) { var f = FRAMES[0][1]; for (var i = 0; i < FRAMES.length; i++) if (t >= FRAMES[i][0]) f = FRAMES[i][1]; return f; }
  function bar(kind) {
    if (kind === "lyx") return '<div class="sf-bar" dir="ltr"><span>File</span><span>Edit</span><span>View</span><span>Insert</span><span>Document</span><span class="fname" style="margin-inline-start:auto;opacity:.6">LyX · homework6.lyx</span></div>';
    if (kind === "overleaf") return '<div class="sf-bar chrome" dir="ltr"><span class="lights"><i></i><i></i><i></i></span><span class="tab">Overleaf · homework6.tex</span></div>';
    return '<div class="sf-bar ipad" dir="ltr"><span>9:41</span><span>Notes</span><span>100%</span></div>';
  }
  function lineText(kind, l) {
    if (kind !== "overleaf") return sup(l);
    return esc(l).replace(/\\[a-z]+/g, function (m) { return '<span class="kw">' + m + "</span>"; });
  }
  function stageHTML(kind, f, p) {
    var w = T().why, src = f.sc === 0 ? L1[kind] : L2[kind], rows = [];
    var same = p && p.sc === f.sc, pn = same ? p.n : 0;
    for (var i = 0; i < f.n; i++) {
      var txt = src[i], c = "sf-line";
      if (f.sc === 0 && f.fix && i === 2) { txt = src[3]; c += " ok"; }
      if (f.sc === 1 && f.fix === 2 && i === 1) { txt = src[4]; c += " ok"; }
      if (f.err && i === 1 && !f.fix) c += " err";
      if (f.doom && i >= 2) c += " doomed";
      if (i >= pn) c += " pop";
      rows.push({ t: txt, c: c, caret: f.caret === i });
    }
    var cls = kind === "lyx" ? "typed" : kind === "overleaf" ? "latex" : "hand paper";
    var h = bar(kind);
    if (kind === "ipad") h += '<span class="sf-ribbon">' + esc(w.ipadRibbon) + "</span>";
    h += '<div class="sf-body ' + cls + '"><div class="stage-q">' + fmt(f.sc === 0 ? T().demo.integral.q : T().demo.ball.q) + '</div><div class="sf-lines" dir="ltr">';
    if (kind === "overleaf") h += '<div class="sf-line"><span class="n"></span><span><span class="kw">\\begin</span>{align*}</span></div>';
    rows.forEach(function (r, i) { h += '<div class="' + r.c + '"><span class="n">' + (i + 1) + "</span><span>" + lineText(kind, r.t) + (r.caret ? '<span class="sf-caret"></span>' : "") + "</span></div>"; });
    if (kind === "overleaf") h += '<div class="sf-line"><span class="n"></span><span><span class="kw">\\end</span>{align*}</span></div>';
    h += "</div>";
    if (f.hint) {
      var fresh = !(p && p.hint === f.hint);
      h += '<div class="pt-card' + (fresh ? " slide-in" : "") + (f.done ? " done" : "") + '"><div class="pt-head">' + markHTML + '<b>PrivTeach</b><span class="pt-tag">' + esc(w.ptTag) + '</span></div><div class="pt-body">' + fmt(f.hint === 1 ? w.one.hint : w.two.hint) + "</div></div>";
    }
    h += "</div>";
    if (f.chat) {
      var pc = (p && p.chat) || 0;
      h += '<div class="chat-over' + (pc === 0 ? " pop" : "") + (f.chat >= 3 ? " crossed" : "") + (f.chat === 4 ? " toss" : "") + '">' +
        '<div class="chat-top"><span class="chat-dot"></span><b>' + esc(w.bot) + '</b><span class="chat-sub">' + esc(w.botSub) + '</span></div>' +
        '<div class="bubble me">' + fmt(w.one.paste) + '</div><div class="bubble bot"><div class="bot-head">' + esc(w.one.botHead) + '</div><div class="sol" dir="ltr"><div>u = x, du = dx</div><div>dv = e<sup>2x</sup>dx, v = ½e<sup>2x</sup></div><div>∫ x e<sup>2x</sup>dx = ½x e<sup>2x</sup> − ∫ ½e<sup>2x</sup>dx</div><div>= ½x e<sup>2x</sup> − ¼e<sup>2x</sup> + C</div></div></div>';
      if (f.chat >= 2) h += '<div class="nothing' + (pc < 2 ? " stamp" : "") + '"><span>✕</span>' + esc(w.nothing) + "</div>";
      if (f.chat >= 3) h += '<svg class="bigx' + (pc < 3 ? " draw" : "") + '" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M12 12 L88 88"/><path d="M88 12 L12 88"/></svg>';
      h += "</div>";
    }
    return h;
  }
  function renderWhy(force) {
    document.querySelectorAll(".surface-switch button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.surface === surface)); });
    var f = frameAt(pl.t), key = surface + lang + JSON.stringify(f);
    if (force || key !== pl.key) {
      var prev = force ? f : pl.prev;
      pl.key = key; pl.prev = f;
      var st = $("why-stage");
      st.classList.toggle("is-ipad", surface === "ipad");
      st.innerHTML = stageHTML(surface, f, prev);
      var c = T().why.cap[f.cap];
      $("why-cap").className = "cap " + (c[0] === "x" ? "bad" : c[0] === "v" ? "good" : "");
      $("why-cap").innerHTML = (c[0] ? '<span class="ci">' + (c[0] === "x" ? "✕" : "✓") + "</span>" : "") + "<span>" + esc(c[1]) + "</span>";
    }
    document.querySelectorAll(".pseg").forEach(function (sg, i) {
      var a = SC[i], b = i + 1 < SC.length ? SC[i + 1] : LOOP;
      var p = Math.max(0, Math.min(1, (pl.t - a) / (b - a)));
      sg.querySelector(".pfill").style.width = (p * 100) + "%";
      sg.classList.toggle("on", pl.t >= a && pl.t < b);
    });
    var pb = $("why-play"); pb.textContent = pl.playing ? "❚❚" : "▶"; pb.setAttribute("aria-label", pl.playing ? T().why.pause : T().why.play);
  }
  function tick(now) {
    if (pl.playing) { if (pl.last) pl.t = (pl.t + (now - pl.last) / 1000) % LOOP; pl.last = now; }
    renderWhy(false);
    requestAnimationFrame(tick);
  }
  document.querySelectorAll(".surface-switch button").forEach(function (b) {
    b.addEventListener("click", function () { surface = b.dataset.surface; renderWhy(true); });
  });
  $("why-play").addEventListener("click", function () { pl.playing = !pl.playing; pl.last = 0; renderWhy(true); });
  document.querySelectorAll(".pseg").forEach(function (sg) { sg.addEventListener("click", function () { pl.t = SC[+sg.dataset.scene]; pl.last = 0; renderWhy(true); }); });
  if (reduced) pl.t = 10.5;
  // pause while off-screen
  if ("IntersectionObserver" in window) new IntersectionObserver(function (en) { pl.visible = en[0].isIntersecting; }, { threshold: 0.1 }).observe($("why-player"));
  requestAnimationFrame(tick);

  /* ---------- interactive demo ---------- */
  var MODES = ["silent", "balanced", "active"], SCN = ["wrong", "stalled", "track"];
  var LINES = {
    wrong: ["y = y_{0} + v_{0}t − ½gt^{2}", "0 = 15 + 20t + 5t^{2}", "t^{2} + 4t + 3 = 0", "t = −1,  t = −3"],
    stalled: ["u = x,   du = dx", "dv = e^{2x} dx", "v ="],
    track: ["y = y_{0} + v_{0}t − ½gt^{2}", "0 = 15 + 20t − 5t^{2}", "t^{2} − 4t − 3 = 0", "t = 4.65 s"]
  };
  var WRONG_AT = { silent: 4, balanced: 3, active: 2 }, STALL = { silent: 90, balanced: 45, active: 20 }, STEP = 620;
  var st = { mode: "balanced", scn: "wrong", lines: 0, idle: 0, done: false, dismissed: false, depth: 0, timers: [], started: false };

  function clearTimers() { st.timers.forEach(clearTimeout); st.timers = []; }
  function later(ms, fn) { st.timers.push(setTimeout(fn, ms)); }

  function buildOpts() {
    var m = $("mode-opts"), s = $("scenario-opts"), d = T().demo;
    m.innerHTML = ""; s.innerHTML = "";
    MODES.forEach(function (k) { m.appendChild(opt("mode", k, d.modes[k].name, d.modes[k].text, st.mode === k)); });
    SCN.forEach(function (k) { s.appendChild(opt("scenario", k, d.scenarios[k].name, d.scenarios[k].text, st.scn === k)); });
    var dial = $("dial");
    dial.querySelectorAll(".tick").forEach(function (t) { t.remove(); });
    for (var i = 0; i < 13; i++) { var t = h("i", "tick" + (i % 6 === 0 ? " major" : ""), "<b></b>"); t.style.transform = "rotate(" + ((-60 + i * 10) * dirSign()) + "deg)"; dial.insertBefore(t, dial.firstChild); }
    paintDial();
  }
  function dirSign() { return lang === "he" ? -1 : 1; }
  function opt(name, val, title, text, on) {
    var l = h("label", "opt" + (on ? " on" : ""));
    l.innerHTML = '<input type="radio" name="' + name + '" value="' + val + '"' + (on ? " checked" : "") + "><b>" + esc(title) + "</b><span>" + esc(text) + "</span>";
    l.querySelector("input").addEventListener("change", function () { if (name === "mode") setMode(val); else setScn(val); });
    return l;
  }
  function paintDial() {
    var idx = MODES.indexOf(st.mode), ticks = Array.prototype.slice.call($("dial").querySelectorAll(".tick")).reverse();
    ticks.forEach(function (t, i) { t.classList.toggle("lit", i <= idx * 6); });
    $("needle").style.transform = "rotate(" + ((idx - 1) * 60 * dirSign()) + "deg)";
    document.querySelectorAll("#mode-opts .opt").forEach(function (o, i) { o.classList.toggle("on", i === idx); o.querySelector("input").checked = i === idx; });
  }
  function setMode(m) { if (m === st.mode) return; st.mode = m; paintDial(); restart(); }
  function setScn(s) { st.scn = s; document.querySelectorAll("#scenario-opts .opt").forEach(function (o, i) { o.classList.toggle("on", SCN[i] === s); }); restart(); }

  (function dialDrag() {
    var dial = $("dial");
    function pick(e) {
      var r = dial.getBoundingClientRect();
      var x = (e.clientX - (r.left + r.width / 2)) * dirSign(), y = r.top + r.height / 2 - e.clientY;
      var a = Math.atan2(x, y) * 180 / Math.PI;
      setMode(MODES[a < -28 ? 0 : a > 28 ? 2 : 1]);
    }
    dial.addEventListener("pointerdown", function (e) { dial.setPointerCapture(e.pointerId); pick(e); });
    dial.addEventListener("pointermove", function (e) { if (e.buttons) pick(e); });
  })();

  function restart() {
    clearTimers();
    st.lines = 0; st.idle = 0; st.done = false; st.dismissed = false; st.depth = 0;
    var n = st.scn === "wrong" ? WRONG_AT[st.mode] : LINES[st.scn].length, idleMax = st.scn === "stalled" ? 90 : 0;
    if (reduced) { st.lines = n; st.idle = idleMax; st.done = true; renderDemo(); return; }
    renderDemo();
    for (var i = 1; i <= n; i++) (function (k) { later(150 + (k - 1) * STEP, function () { st.lines = k; renderDemo(); }); })(i);
    var base = 150 + n * STEP;
    for (var s = 5; s <= idleMax; s += 5) (function (k) { later(base + k * 40, function () { st.idle = k; renderDemo(); }); })(s);
    later(base + idleMax * 40 + 250, function () { st.done = true; renderDemo(); });
  }

  function hintVisible() { return st.scn === "wrong" ? st.done : st.scn === "stalled" && st.idle >= STALL[st.mode]; }

  function renderDemo() {
    var d = T().demo, doc = st.scn === "stalled" ? d.integral : d.ball;
    $("demo-doc").textContent = doc.doc;
    $("demo-q").innerHTML = fmt(doc.q);
    document.querySelector(".roof").style.display = st.scn === "stalled" ? "none" : "";
    var box = $("demo-lines"), lines = LINES[st.scn];
    var shown = box.children.length;
    if (st.lines < shown) { box.innerHTML = ""; shown = 0; }
    for (var i = shown; i < st.lines; i++) {
      var caret = st.scn === "stalled" && i === lines.length - 1 ? '<span class="caret"></span>' : "";
      box.appendChild(h("div", "ln", '<span class="num">' + (i + 1) + '</span><span class="' + (reduced ? "" : "write") + '" style="white-space:pre">' + sup(lines[i]) + caret + "</span>"));
    }
    var ov = $("demo-overlay"), vis = hintVisible(), showCard = vis && !st.dismissed;
    var showPill = !showCard && (st.mode !== "silent" || st.dismissed);
    var tick = st.scn === "track" && st.mode === "active" && st.done;
    var key = (showCard ? "c" + st.depth : "") + (showPill ? "p" + tick : "");
    if (ov.dataset.key !== key + lang) {
      ov.dataset.key = key + lang; ov.innerHTML = "";
      if (showCard) ov.appendChild(card());
      else if (showPill) ov.appendChild(h("div", "glass pill", '<span class="mark"><span></span></span>' + (tick ? "<span>" + esc(d.tick) + ' <span class="ok">✓</span></span>' : "")));
    }
    var writing = st.lines < (st.scn === "wrong" ? WRONG_AT[st.mode] : lines.length) || (st.scn !== "stalled" && !st.done);
    var idleTxt = Math.floor(st.idle / 60) + ":" + String(st.idle % 60).padStart(2, "0");
    $("status-main").innerHTML = st.dismissed ? esc(d.status.dismissed) : writing ? esc(d.status.writing) : st.scn === "stalled" ? esc(d.status.idle) + ' <bdi dir="ltr">' + idleTxt + "</bdi>" : esc(d.status[st.scn]);
    $("status-why").textContent = (vis || st.done) && !st.dismissed ? d.why[st.scn][st.mode] : "";
    $("reopen").hidden = !(st.dismissed && vis);
  }

  function card() {
    var d = T().demo, hints = d.hints[st.scn][st.mode], last = st.depth === hints.length - 1;
    var offer = st.scn === "stalled" && st.mode === "silent";
    var c = h("div", "glass hint-card");
    var ps = hints.slice(0, st.depth + 1).map(function (x, i) { return '<p class="' + (i === st.depth ? "cur" : "") + '">' + fmt(x) + "</p>"; }).join("");
    c.innerHTML = '<div class="row">' + markHTML.replace("mark live", "mark live") + '<div class="hints">' + ps + "</div></div>" + (last ? '<p class="last">' + esc(d.last) + "</p>" : "") + '<div class="btns"></div>';
    var b = c.querySelector(".btns");
    if (!last) { var more = h("button", "chip primary", esc(offer && st.depth === 0 ? d.first : d.deeper)); more.type = "button"; more.onclick = function () { st.depth++; renderDemo(); }; b.appendChild(more); }
    var x = h("button", "chip", esc(d.dismiss)); x.type = "button"; x.onclick = function () { st.dismissed = true; renderDemo(); }; b.appendChild(x);
    return c;
  }
  $("replay").addEventListener("click", restart);
  $("reopen").addEventListener("click", function () { st.dismissed = false; renderDemo(); });

  /* ---------- bento bars ---------- */
  var BARS = [12, 22, 9, 34, 18, 47, 28, 14, 63, 25, 38, 11, 20, 55, 31, 16, 78, 42, 24, 13, 36, 58, 19, 27, 93, 45, 21, 33, 15, 50, 26, 70, 39, 17, 29, 10];
  var hasBars = !!$("bars");
  (function () { var b = $("bars"); if (!b) return; BARS.forEach(function (v) { var i = h("i"); i.style.height = v + "%"; b.appendChild(i); }); })();
  function paintBars() {
    if (!hasBars) return;
    var v = +$("threshold").value, line = 96 - v * 0.88, on = 0;
    $("bars").querySelectorAll("i").forEach(function (el, k) { var a = BARS[k] > line; el.classList.toggle("on", a); if (a) on++; });
    $("bar-line").style.bottom = line + "%";
    var txt = T().bento.c1.count.replace("{a}", on).replace("{b}", BARS.length);
    $("bar-count").textContent = txt; $("threshold").setAttribute("aria-valuetext", txt);
  }
  if (hasBars) $("threshold").addEventListener("input", paintBars);

  /* ---------- platform carousel ---------- */
  (function () {
    var track = $("plat-track"); if (!track) return;
    var cards = track.querySelectorAll(".plat"), dots = $("car-dots");
    cards.forEach(function (c, i) { var d = h("button", "car-dot"); d.type = "button"; d.setAttribute("aria-label", String(i + 1)); d.onclick = function () { go(i); }; dots.appendChild(d); });
    function cur() {
      var r = track.getBoundingClientRect(), best = 0, bd = 1e9;
      cards.forEach(function (c, i) { var cr = c.getBoundingClientRect(); var dd = Math.abs((lang === "he" ? r.right - cr.right : cr.left - r.left)); if (dd < bd) { bd = dd; best = i; } });
      return best;
    }
    function go(i) { i = Math.max(0, Math.min(cards.length - 1, i)); cards[i].scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "nearest", inline: "start" }); }
    function paint() { var c = cur(); dots.querySelectorAll(".car-dot").forEach(function (d, i) { d.setAttribute("aria-current", String(i === c)); }); }
    $("car-prev").onclick = function () { go(cur() - 1); };
    $("car-next").onclick = function () { go(cur() + 1); };
    track.addEventListener("keydown", function (e) {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      var fwd = (e.key === "ArrowRight") !== (lang === "he");
      go(cur() + (fwd ? 1 : -1));
    });
    track.addEventListener("scroll", function () { requestAnimationFrame(paint); }, { passive: true });
    paint();
  })();

  /* ---------- platform art ---------- */
  (function () {
    var d = "", p = "";
    for (var t = 0; t < 78; t++) d += (t ? "L" : "M") + (2 + t * 2) + " " + (28 - 24 * Math.exp(-t / 26) * Math.cos(t / 3.6)).toFixed(1);
    $("decay").setAttribute("d", d);
    for (var k = 0; k < 94; k++) { var s = k / 20; p += (k ? "L" : "M") + (18 + s * 45).toFixed(1) + " " + (137 - 3.4 * (15 + 20 * s - 5 * s * s)).toFixed(1); }
    $("parabola").setAttribute("d", p);
  })();

  /* ---------- waitlist ---------- */
  var picked = [];
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  function buildChecks() {
    var box = $("device-checks"); box.innerHTML = "";
    T().wait.devices.forEach(function (dv) {
      var on = picked.indexOf(dv[2]) > -1;
      var l = h("label", "check" + (on ? " on" : ""));
      l.innerHTML = '<input type="checkbox" value="' + dv[2] + '"' + (on ? " checked" : "") + ">" + logo(dv[3]) + '<span class="ck-t"><span>' + esc(dv[0]) + "</span><small>" + esc(dv[1]) + "</small></span>";
      l.querySelector("input").addEventListener("change", function (e) {
        var v = e.target.value, i = picked.indexOf(v);
        if (i > -1) picked.splice(i, 1); else picked.push(v);
        l.classList.toggle("on", i === -1); showErr("");
      });
      box.appendChild(l);
    });
  }
  function showErr(msg, field) {
    $("wl-error").textContent = msg;
    ["wl-name", "wl-email", "wl-phone"].forEach(function (id) { $(id).setAttribute("aria-invalid", String(id === field)); });
  }
  $("wl-name").addEventListener("input", function () { showErr(""); });
  $("wl-email").addEventListener("input", function () { showErr(""); });
  $("wl-phone").addEventListener("input", function () { showErr(""); });

  $("wait-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var w = T().wait, btn = $("wl-submit");
    if (btn.disabled) return;
    var name = $("wl-name").value.trim(), email = $("wl-email").value.trim(), phone = $("wl-phone").value.trim();
    if (name.length < 2) { showErr(w.badName, "wl-name"); $("wl-name").focus(); return; }
    if (!EMAIL.test(email)) { showErr(w.badEmail, "wl-email"); $("wl-email").focus(); return; }
    if ((phone.match(/\d/g) || []).length < 9 || !/^[+\d\s().-]+$/.test(phone)) { showErr(w.badPhone, "wl-phone"); $("wl-phone").focus(); return; }
    if (!picked.length) { showErr(w.badPlatform); return; }
    if (!CFG.signupUrl) { showErr(w.notReady); return; }
    showErr(""); btn.disabled = true; btn.textContent = w.sending;
    var body = new URLSearchParams({ name: name, email: email, phone: phone, devices: picked.join(", "), lang: lang, website: e.target.website.value || "", page: location.href.split("#")[0] });
    fetch(CFG.signupUrl, { method: "POST", mode: "no-cors", body: body })
      .then(function () { done(email); })
      .catch(function () { showErr(w.fail); })
      .then(function () { btn.disabled = false; btn.textContent = T().wait.submit; });
  });
  function done(email) {
    var w = T().wait, area = $("wait-area"), form = $("wait-form");
    form.hidden = true;
    var d = h("div", "done");
    d.tabIndex = -1; d.setAttribute("role", "status");
    var parts = w.confirm.split("{e}");
    d.innerHTML = '<span class="tick">✓</span><h3>' + esc(w.done) + "</h3><p>" + esc(parts[0]) + '<bdi dir="ltr">' + esc(email) + "</bdi>" + esc(parts[1] || "") + '</p><button type="button" class="link">' + esc(w.again) + "</button>";
    d.querySelector("button").onclick = function () { d.remove(); form.reset(); picked = []; buildChecks(); form.hidden = false; };
    area.appendChild(d); d.focus({ preventScroll: true });
  }

  /* ---------- language switch ---------- */
  function renderAll() { paintLogos(); applyText(); heroLines(); renderWhy(true); buildOpts(); renderDemo(); paintBars(); buildChecks(); }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang; try { localStorage.setItem(KEY, lang); } catch (e) {}
      renderAll();
    });
  });

  renderAll();
  // start the demo when it scrolls into view
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting && !st.started) { st.started = true; restart(); io.disconnect(); } }, { threshold: 0.3 });
    io.observe($("demo"));
  } else { st.started = true; restart(); }
})();
