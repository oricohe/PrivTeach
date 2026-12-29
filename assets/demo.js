/* The live demo: the PrivTeach window of the Windows app over a generic document.
   The window's markup, behaviour and wording follow PAGE in lyx_popup.py, and the level card follows app.html.
   The student's writing and the answers are scripted, nothing is sent anywhere. */
(function () {
  "use strict";
  var root = document.getElementById("demo-screen");
  if (!root) return;
  var reduced = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (id) { return document.getElementById("pt-" + id); };

  var EXAMPLES = ["mistake", "stuck", "good"], example = "mistake", DEVICE = { mistake: "lyx", stuck: "ipad", good: "page" };   // their lines are in i18n.js: demo.app.work
  var LEVELS = ["instant", "delayed", "end"], GIVE_TIME = 20, LINE_MS = reduced ? 150 : 1000, PAUSE_MS = 1300;

  var L, level = "instant", timers = [], started = false;
  var lines, fixed, waiting, mistake, busy, left, messages, okTimer, onYes, onNo, phase, hints, manual;

  /* ---------- text with formulas, as in tree.js ---------- */
  function math(el, tex) {
    var tall = /\\(frac|int|sum)/.test(tex) ? "\\displaystyle " : "";
    try { el.innerHTML = window.katex.renderToString(tall + tex, { throwOnError: false, strict: "ignore" }); }
    catch (e) { el.textContent = tex; }
  }
  function rich(el, text) {
    el.textContent = "";
    text.split("$").forEach(function (part, i) {
      if (!part) return;
      if (i % 2 === 0) {
        var mark = i && /^[?.,]/.test(part) ? part[0] : "";          // punctuation stays on the formula's line
        if (mark) { var keep = document.createElement("span"); keep.style.whiteSpace = "nowrap"; keep.append(el.lastChild, mark); el.appendChild(keep); }
        el.appendChild(document.createTextNode(part.slice(mark.length))); return;
      }
      var s = document.createElement("span"); s.className = "pt-inline"; math(s, part); el.appendChild(s);
    });
  }

  /* ---------- the document ---------- */
  function drawLines(from) {
    var box = $("lines");
    while (box.children.length > from) box.lastChild.remove();
    for (var i = from; i < lines.length; i++) {
      var row = document.createElement("div"), body = document.createElement("span");
      row.className = "pt-row" + (reduced ? "" : " pt-write");
      body.dir = "auto"; rich(body, lines[i]); row.appendChild(body); box.appendChild(row);
    }
  }
  function write(source, upTo, then) {
    if (lines.length >= upTo) { then(); return; }
    later(LINE_MS, function () { lines.push(source[lines.length]); drawLines(lines.length - 1); write(source, upTo, then); });
  }

  /* ---------- the hint ---------- */
  function light(name, on) { root.classList.toggle(name, on); }
  function toast(d) {
    light("stuck", !!d.offer && $("drawer").hidden);
    var bad = d.variant === "mistake", open = !$("drawer").hidden;
    if (bad) { $("clearer").hidden = false; light("wrong", true); }
    if (d.variant === "ok") light("wrong", false);
    if (bad || open) add("tutor", d.body, bad ? "warning" : "", d.title);
    if (open) return;
    clearTimeout(okTimer);
    $("toast").dataset.variant = d.variant;
    $("badge").textContent = L.badge[d.variant];
    $("title").textContent = d.title;
    rich($("body"), d.body);
    rich($("line"), d.line || "");
    $("quote").hidden = !d.line;
    $("actions").hidden = !(bad || d.offer);
    $("yes").textContent = bad ? L.inChat : L.yes;
    $("no").textContent = bad ? L.clearer : L.no;
    onYes = bad ? chat : function () { chat(); askStuck(); };
    onNo = bad ? function () { chat(); ask(L.clearer, L.clearerAnswer); } : hide;
    $("toast").hidden = false;
    $("unread").hidden = !bad;
    
  }
  function hide() { clearTimeout(okTimer); light("stuck", false); $("toast").hidden = true; }

  /* ---------- the chat ---------- */
  function chat() {
    $("drawer").hidden = false; $("unread").hidden = true; hide(); drawChat();
    if (window.matchMedia("(hover: hover)").matches) $("input").focus({ preventScroll: true });
  }
  function fold() { $("drawer").hidden = true; }
  function add(role, text, tone, title) { var m = { role: role, text: text, tone: tone || "", title: title || "" }; messages.push(m); drawChat(); return m; }
  function thinking() { return messages.some(function (m) { return m.tone === "loading"; }); }
  function drawChat() {
    var box = $("messages"); box.textContent = "";
    messages.forEach(function (m) {
      var el = document.createElement("div"), who = document.createElement("b"), body = document.createElement("div");
      el.className = "pt-msg " + m.role + " " + m.tone;
      who.className = "pt-who"; who.textContent = m.role === "user" ? L.you : m.title || "PrivTeach";
      body.dir = "auto"; rich(body, m.text);
      el.append(who, body); box.appendChild(el);
    });
    if (!messages.length) { var e = document.createElement("div"); e.className = "pt-empty"; e.textContent = L.empty; box.appendChild(e); }
    box.scrollTop = box.scrollHeight;
    ["send", "hint", "clearer"].forEach(function (id) { $(id).disabled = thinking(); });
  }
  function ask(text, answer, then) {
    text = text.trim();
    if (!text || thinking()) return false;
    add("user", text);
    var m = add("tutor", L.thinking, "loading");
    later(1100, function () { m.text = answer; m.tone = ""; drawChat(); if (then) then(); });
    return true;
  }
  function askStuck() {
    if (example === "mistake") { ask(L.stuck, mistake ? L.stuckWrong : lines.length < 2 ? L.stuckStart : lines.length < 6 ? L.stuckNext : L.stuckDone); return; }
    if (example === "good" || fixed) { ask(L.stuck, L.stuckGood); return; }
    if (ask(L.stuck, L.proofHints[Math.min(hints, L.proofHints.length - 1)], function () { if (!fixed && phase !== "writing") say("hinted"); })) hints++;
  }

  /* ---------- when a hint shows: the three levels of the app ---------- */
  function later(ms, fn) { timers.push(setTimeout(fn, ms)); }
  function auto(ms, fn) { later(ms, function () { if (!manual) fn(); }); }
  function stop() { timers.forEach(clearTimeout); timers = []; }
  function say(key) {
    phase = key;
    $("status").textContent = L.status[key].replace("{n}", left);
    $("fix").hidden = !(key === "hinted" || (mistake && key.indexOf("shown") === 0));
    $("status").classList.toggle("good", /Done$/.test(key));
    $("fix").textContent = example === "stuck" ? L.goOn : L.fix;
    $("done").classList.toggle("pt-nudge", key === "waits" || key === "fixed" || key === "quietGood");
  }
  function show() { waiting = false; toast({ variant: "mistake", title: L.lineNo, body: L.hintText, line: lines[1] }); $("lines").children[1].classList.add("pt-marked"); say(level === "instant" ? "shown" : "shownLater"); auto(5500, fix); }
  function countdown() {
    if (!waiting) return;
    if (left <= 0) { show(); return; }
    say("time");
    later(300, function () { left--; countdown(); });
  }
  function begin() {
    stop(); clearTimeout(okTimer);
    lines = []; fixed = waiting = mistake = busy = false; left = GIVE_TIME; messages = []; hints = 0; manual = false;
    light("wrong", false); hide(); fold(); setBusy(false);
    $("unread").hidden = $("clearer").hidden = true;
    drawLines(0); drawChat(); say("writing");
    if (!started) return;
    var work = L.work;
    if (example === "stuck") {
      write(work.stuck, 2, function () { clock(0); });
      return;
    }
    if (example === "good") {
      write(work.good, work.good.length, function () { later(PAUSE_MS, function () { fixed = true; say("quietGood"); auto(2200, press); }); });
      return;
    }
    write(work.wrong, 2, function () {
      later(level === "instant" ? 500 : PAUSE_MS, function () {
        waiting = mistake = true;
        if (level === "instant") { show(); return; }
        if (level === "delayed") countdown(); else say("quiet");
        write(work.wrong, 4, function () { if (level === "end" && waiting) later(600, function () { if (waiting) { say("waits"); auto(2500, press); } }); });
      });
    });
  }
  function press() { say("pressed"); check(); }
  function clock(sec) {                         // the app offers help after 20 seconds without typing
    if (phase === "hinted" || fixed) return;
    $("status").textContent = L.status.idle.replace("{t}", "0:" + ("0" + sec).slice(-2));
    phase = "idle";
    if (sec < GIVE_TIME) { later(130, function () { clock(sec + 1); }); return; }
    say(hints ? "hinted" : "offer");
    if (hints || !$("drawer").hidden) return;
    toast({ variant: "idle", title: L.needHelp, body: L.offer, offer: true });
    auto(2300, function () {
      chat(); askStuck();
      auto(6500, function () { askStuck(); auto(6500, fix); });
    });
  }
  function setBusy(on) {
    busy = on;
    $("done").disabled = $("recheck").disabled = on;
    $("done").textContent = on ? L.checking : L.done;
    $("recheck").textContent = on ? L.checking : L.recheck;
  }
  function check() {
    if (busy) return;
    setBusy(true);
    later(1000, function () {
      setBusy(false);
      if (!lines.length) toast({ variant: "idle", title: L.notYet, body: L.nothing });
      else if (example === "mistake" && lines.length > 1 && !fixed) { mistake = true; show(); }
      else { toast({ variant: "ok", title: L.checked, body: L.good }); if (fixed && phase !== "writing") say(example === "stuck" ? "proofDone" : "exerciseDone"); }
    });
  }
  function fix() {
    var right = L.work[example === "stuck" ? "proof" : "right"];
    stop(); setBusy(false);
    messages = messages.filter(function (m) { return m.tone !== "loading"; });
    fixed = true; mistake = waiting = false; drawChat();
    fold(); say("writing");
    if (example === "stuck") hide();
    else for (var i = 1; i < lines.length; i++) $("lines").children[i].classList.add("pt-gone");
    later(example === "stuck" ? 300 : 900, function () {
      lines = right.slice(0, 2); drawLines(1); say("writing");
      if (example === "mistake") later(PAUSE_MS, function () {      // the next check finds no mistake, so the hint goes away
        light("wrong", false); $("unread").hidden = $("clearer").hidden = true;
        if ($("toast").dataset.variant === "mistake") hide();
      });
      write(right, right.length, function () { say("fixed"); auto(1400, press); });
    });
  }

  /* ---------- buttons ---------- */
  ["pointerdown", "keydown"].forEach(function (n) { $("all").addEventListener(n, function () { manual = true; }, true); });
  $("close").onclick = hide;
  $("yes").onclick = function () { onYes(); };
  $("no").onclick = function () { onNo(); };
  $("fab").onclick = function () { if ($("drawer").hidden) chat(); else fold(); };
  $("fold").onclick = fold;
  $("gear").onclick = function () {
    fold();
    var on = document.querySelector("#pt-levels input:checked");
    on.focus({ preventScroll: true });
    $("card").scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" });
  };
  root.addEventListener("keydown", function (e) { if (e.key === "Escape") fold(); });
  $("form").onsubmit = function (e) { e.preventDefault(); if (ask($("input").value, L.scripted)) $("input").value = ""; };
  $("input").oninput = function () { this.dir = this.value ? "auto" : document.documentElement.dir; };
  $("hint").onclick = askStuck;
  $("clearer").onclick = function () { ask(L.clearer, L.clearerAnswer); };
  $("done").onclick = $("recheck").onclick = check;
  $("fix").onclick = fix;
  $("replay").onclick = begin;
  EXAMPLES.forEach(function (k) { $("ex-" + k).onclick = function () { example = k; started = true; question(); begin(); }; });
  $("levels").addEventListener("change", function (e) { level = e.target.value; labels(); started = true; begin(); });

  function question() {
    EXAMPLES.forEach(function (k) { $("ex-" + k).setAttribute("aria-pressed", String(k === example)); });
    root.dataset.device = DEVICE[example];
    rich($("q"), L.questions[example]);
  }
  function labels() {
    LEVELS.forEach(function (k) { $("face-" + k).textContent = L.levels[k][0]; });
    $("levelHint").textContent = L.levels[level][1];
    $("sub").textContent = L.doc + " • " + L.levels[level][0];
  }

  window.renderDemo = function (text) {
    L = text;
    $("toast").dir = $("drawer").dir = $("input").dir = document.documentElement.dir;
    question();
    labels();
    begin();
  };
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting && !started) { started = true; io.disconnect(); begin(); }
    }, { threshold: 0.35 });
    io.observe(root);
  } else started = true;
})();
