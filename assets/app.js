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
    typst: { name: "Typst", glyph: '<path d="M10 4v12.5c0 2 1 3 2.6 3 1.2 0 2.2-.4 3-1M6.5 8.5h9" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' },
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
  }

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

  /* ---------- visitor stats: only when config.js has a Google Analytics ID ---------- */
  function track(name, data) { if (window.gtag) gtag("event", name, data); }
  if (/^G-\w+$/.test(CFG.analyticsId || "")) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", CFG.analyticsId);
    var ga = h("script"); ga.async = true; ga.src = "https://www.googletagmanager.com/gtag/js?id=" + CFG.analyticsId;
    document.head.appendChild(ga);
    $("ga-note").hidden = false;
  }

  /* ---------- scroll down to a card, then it glows for about a second ---------- */
  function goGlow(card, to, focus) {
    var stacked = matchMedia("(max-width:767px)").matches;
    (stacked ? card : to).scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: stacked && card.offsetHeight < innerHeight - 80 ? "center" : "start" });
    var last = -1, still = 0, tries = 0;
    var t = setInterval(function () {                      // wait until the scrolling has stopped
      still = scrollY === last ? still + 1 : 0; last = scrollY;
      if (still < 3 && ++tries < 60) return;
      clearInterval(t);
      document.querySelectorAll(".glow").forEach(function (c) { c.classList.remove("glow"); });
      void card.offsetWidth; card.classList.add("glow");
      if (focus) focus.focus({ preventScroll: true });
      setTimeout(function () { card.classList.remove("glow"); }, 1100);
    }, 50);
  }
  document.querySelectorAll(".plat-get").forEach(function (a) {
    a.addEventListener("click", function (e) { e.preventDefault(); var c = $(a.hash.slice(1)); goGlow(c, $("downloads"), c.querySelector(".btn")); });
  });
  // downloading opens the steps, where the third one is getting a key
  document.querySelectorAll(".dl-card a[download]").forEach(function (a) {
    a.addEventListener("click", function () { var c = a.closest(".dl-card"); c.querySelector("details").open = true; track("download", { product: c.id.slice(3) }); });
  });

  /* ---------- the one form: a Kotama key for LyX and Chrome, an update for iPad ---------- */
  var product = "", EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // A random number kept in this browser, so only it can show its key again. It says nothing about the person.
  var browserId = "";
  function browser() {
    try { browserId = browserId || localStorage.getItem("pt-browser") || ""; } catch (e) {}
    if (!browserId) browserId = Array.from(crypto.getRandomValues(new Uint8Array(16)), function (n) { return ("0" + n.toString(16)).slice(-2); }).join("");
    try { localStorage.setItem("pt-browser", browserId); } catch (e) {}
    return browserId;
  }
  function paintKey() {
    var k = T().key, box = $("key-opts"); box.innerHTML = "";
    k.opts.forEach(function (o) {
      var l = h("label", "check" + (o[0] === product ? " on" : ""));
      l.innerHTML = '<input type="radio" name="product" value="' + o[0] + '"' + (o[0] === product ? " checked" : "") + ">" + logo(o[3]) + '<span class="ck-t"><span>' + esc(o[1]) + "</span><small>" + esc(o[2]) + "</small></span>";
      l.querySelector("input").addEventListener("change", function () { setProduct(o[0]); });
      box.appendChild(l);
    });
    if (!$("k-submit").disabled) $("k-submit").textContent = product === "ipad" ? k.submitIpad : k.submit;
  }
  function setProduct(p) {
    product = p; keyErr("");
    $("key-opts").querySelectorAll("input").forEach(function (i) { i.checked = i.value === p; i.parentNode.classList.toggle("on", i.checked); });
    $("k-submit").textContent = p === "ipad" ? T().key.submitIpad : T().key.submit;
  }
  function keyErr(msg, field) {
    $("k-error").textContent = msg;
    ["k-name", "k-email"].forEach(function (id) { $(id).setAttribute("aria-invalid", String(id === field)); });
    if (field) $(field).focus();
  }
  ["k-name", "k-email"].forEach(function (id) { $(id).addEventListener("input", function () { keyErr(""); }); });
  document.querySelectorAll(".key-go").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.preventDefault();
      if (keyResult && keyResult[2]) { goGlow($("get-key"), $("get-key")); return; }   // never hide a key that is on screen
      keyAgain(); if (b.dataset.product) setProduct(b.dataset.product);
      goGlow($("get-key"), $("get-key"), $("k-name"));
    });
  });
  $("key-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var k = T().key, btn = $("k-submit"), name = $("k-name").value.trim(), email = $("k-email").value.trim();
    if (btn.disabled) return;
    if (!product) { keyErr(k.badPick); return; }
    if (name.length < 2) { keyErr(T().form.badName, "k-name"); return; }
    if (!EMAIL.test(email)) { keyErr(T().form.badEmail, "k-email"); return; }
    if (!CFG.signupUrl) { keyErr(T().form.notReady); return; }
    keyErr(""); btn.disabled = true; btn.textContent = k.sending;
    fetch(CFG.signupUrl, { method: "POST", body: new URLSearchParams({ action: "key", name: name, email: email, product: product, lang: lang, browser: product === "ipad" ? "" : browser() }) })
      .then(function (r) { return r.json(); })
      .then(function (r) {
        if (["waiting", "taken", "ipad"].indexOf(r.status) < 0 && !(r.status === "sent" && r.key)) { keyErr(r.status === "bad" ? T().form.badEmail : T().key.fail); return; }
        track("key_request", { product: product, result: r.status }); keyDone(r.status, email, r.key);
      })
      .catch(function () { keyErr(T().key.fail); })
      .then(function () { btn.disabled = false; paintKey(); });
  });
  var keyResult = null;
  function keyDone(status, email, secret) {
    keyResult = [status, email, secret];
    var k = T().key, old = $("key-area").querySelector(".done"), d = h("div", "done"), key = secret ? "key" : { waiting: "wait", taken: "taken", ipad: "ipad" }[status];
    if (old) old.remove();
    d.tabIndex = -1; d.setAttribute("role", "status");
    d.innerHTML = (secret || key === "ipad" ? '<span class="tick">✓</span>' : "") + "<h3>" + esc(k[key + "T"]) + "</h3>" + (secret
      ? '<p class="key-save">' + esc(k.save) + '</p><code class="key-code" dir="ltr">' + esc(secret) + '</code><button type="button" class="btn btn-primary key-copy">' + esc(k.copy) + "</button><p>" + esc(k.next) + "</p>"
      : "<p>" + esc(k[key]).replace("{e}", '<bdi dir="ltr">' + esc(email).replace(/\$/g, "$$$$") + "</bdi>") + "</p>") +
      '<button type="button" class="link">' + esc(status === "waiting" ? k.retry : k.again) + "</button>";
    if (secret) d.querySelector(".key-copy").onclick = function () {
      var b = this, r = document.createRange(); r.selectNodeContents(d.querySelector(".key-code"));
      getSelection().removeAllRanges(); getSelection().addRange(r);          // selected too, in case copying is blocked
      if (navigator.clipboard) navigator.clipboard.writeText(secret).then(function () { b.textContent = T().key.copied; }, function () {});
    };
    d.querySelector(".link").onclick = function () { keyAgain(); if (status !== "waiting") $("k-email").value = ""; $("k-email").focus(); };
    $("key-form").hidden = true; $("key-area").appendChild(d); d.focus({ preventScroll: true });
  }
  function keyAgain() {
    var d = $("key-area").querySelector(".done"); if (d) d.remove();
    keyResult = null; $("key-form").hidden = false;
  }

  /* ---------- language switch ---------- */
  function renderAll() { paintLogos(); applyText(); window.renderDemo(T().demo.app); paintBars(); paintKey(); if (keyResult) keyDone(keyResult[0], keyResult[1], keyResult[2]); }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang; try { localStorage.setItem(KEY, lang); } catch (e) {}
      renderAll();
    });
  });

  renderAll();
})();
