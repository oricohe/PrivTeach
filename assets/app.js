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

  /* ---------- Download buttons in the platform cards: scroll down, then the matching download glows ---------- */
  document.querySelectorAll(".plat-get").forEach(function (a) {
    a.addEventListener("click", function (e) {
      e.preventDefault();
      var card = $(a.hash.slice(1)), stacked = matchMedia("(max-width:767px)").matches;
      (stacked ? card : $("downloads")).scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: stacked ? "center" : "start" });
      var last = -1, still = 0, tries = 0;
      var t = setInterval(function () {                      // wait until the scrolling has stopped
        still = scrollY === last ? still + 1 : 0; last = scrollY;
        if (still < 3 && ++tries < 60) return;
        clearInterval(t);
        document.querySelectorAll(".dl-card.glow").forEach(function (c) { c.classList.remove("glow"); });
        void card.offsetWidth; card.classList.add("glow");
        card.querySelector(".btn").focus({ preventScroll: true });
        setTimeout(function () { card.classList.remove("glow"); }, 1100);
      }, 50);
    });
  });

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
  function renderAll() { paintLogos(); applyText(); window.renderDemo(T().demo.app); paintBars(); buildChecks(); }
  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      if (b.dataset.lang === lang) return;
      lang = b.dataset.lang; try { localStorage.setItem(KEY, lang); } catch (e) {}
      renderAll();
    });
  });

  renderAll();
})();
