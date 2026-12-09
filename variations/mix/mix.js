/*
  Layout variation "mix". Part 1 is from ../handover/handover.js (menu, phase
  tabs, hand-over builder). Part 2 is from ../embedded/embedded.js (sample run
  terminal, work builder and brief).
*/
(function () {
  "use strict";

  /* ---------- mobile menu ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  if (toggle && mobileNav) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
      mobileNav.hidden = !open;
    };
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ---------- factory status: phase tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".phase-tab"));
  var panels = tabs.map(function (t) {
    return document.getElementById(t.getAttribute("aria-controls"));
  });

  function selectTab(index, focus) {
    tabs.forEach(function (t, i) {
      var on = i === index;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panels[i].hidden = !on;
    });
    if (focus) tabs[index].focus();
  }

  if (tabs.length) {
    selectTab(0, false);
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () {
        selectTab(i, false);
      });
      t.addEventListener("keydown", function (e) {
        var next = null;
        if (e.key === "ArrowRight") next = (i + 1) % tabs.length;
        else if (e.key === "ArrowLeft") next = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = tabs.length - 1;
        if (next !== null) {
          e.preventDefault();
          selectTab(next, true);
        }
      });
    });
  }

  /* ---------- hand-over builder ---------- */
  var builder = document.getElementById("keep-builder");
  var groupsEl = document.getElementById("keep-groups");
  var countUs = document.getElementById("count-us");
  var countUsual = document.getElementById("count-usual");
  var countUsualNote = document.getElementById("count-usual-note");

  function isBuild(s) {
    return s.way !== "audit";
  }
  function isFactory(s) {
    return s.way === "setup" || s.way === "managed";
  }

  // usual: "yes" usually included, "part" sometimes or in part, "no" not usually
  var ITEMS = [
    { group: "Your repository", text: "All the code, in your repository under your account", when: isBuild, usual: "yes" },
    { group: "Your repository", text: "A written readiness report: what stops agents in your repository and pipeline", when: function (s) { return s.way === "audit"; }, usual: "no" },
    { group: "Your repository", text: "A proposed first step, with time and cost", when: function (s) { return s.way === "audit"; }, usual: "part" },

    { group: "The factory configuration", text: "Agent setup, kept as files in your repository", when: isFactory, usual: "no" },
    { group: "The factory configuration", text: "Checks wired into your pipeline", when: isBuild, usual: "part" },
    { group: "The factory configuration", text: "Approval rules and cost limits you set", when: isFactory, usual: "no" },
    { group: "The factory configuration", text: "A test for each fixed fault, so it stays fixed", when: function (s) { return isBuild(s) && s.kinds.fix; }, usual: "part" },
    { group: "The factory configuration", text: "Acceptance notes for each feature, signed by you", when: function (s) { return isBuild(s) && s.kinds.build; }, usual: "part" },
    { group: "The factory configuration", text: "The upgrade path, with each step recorded", when: function (s) { return isBuild(s) && s.kinds.update; }, usual: "part" },
    { group: "The factory configuration", text: "Item-by-item status of the backlog", when: function (s) { return isBuild(s) && s.kinds.backlog; }, usual: "part" },

    { group: "The record", text: "Every attempt: what was tried, checked and what it cost", when: isBuild, usual: "no" },
    { group: "The record", text: "Failures listed as failures, with what happened next", when: isBuild, usual: "no" },
    { group: "The record", text: "A monthly report of cost and outcomes", when: function (s) { return s.way === "managed"; }, usual: "part" },

    { group: "Your people", text: "A runbook written for your setup", when: function (s) { return isFactory(s) && s.people; }, usual: "no" },
    { group: "Your people", text: "Paired weeks with our engineer before you take over", when: function (s) { return s.way === "managed" && s.people; }, usual: "no" }
  ];

  var MARKS = {
    us: '<span class="mark yes"><span aria-hidden="true">✓</span><span class="w">Yours</span></span>',
    yes: '<span class="mark yes"><span aria-hidden="true">✓</span><span class="w">Usually</span></span>',
    part: '<span class="mark part"><span aria-hidden="true">◐</span><span class="w">Partly</span></span>',
    no: '<span class="mark no"><span aria-hidden="true">–</span><span class="w">Rarely</span></span>'
  };
  var SR = { yes: "usually included", part: "partly included", no: "rarely included" };

  var previous = {};

  function readState() {
    var data = new FormData(builder);
    var kinds = {};
    data.getAll("kind").forEach(function (k) {
      kinds[k] = true;
    });
    return { way: data.get("way") || "managed", kinds: kinds, people: data.get("people") === "yes" };
  }

  function escapeHtml(s) {
    return s.replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function render() {
    var s = readState();
    var chosen = ITEMS.filter(function (it) {
      return it.when(s);
    });
    var groups = [];
    var byGroup = {};
    chosen.forEach(function (it) {
      if (!byGroup[it.group]) {
        byGroup[it.group] = [];
        groups.push(it.group);
      }
      byGroup[it.group].push(it);
    });

    var full = chosen.filter(function (it) { return it.usual === "yes"; }).length;
    var part = chosen.filter(function (it) { return it.usual === "part"; }).length;

    countUs.textContent = String(chosen.length);
    countUsual.textContent = String(full);
    countUsualNote.textContent = (full === 1 ? "item" : "items") + (part ? ", " + part + " in part" : "");

    var seen = {};
    var html = "";
    if (!chosen.length) {
      html = '<p class="builder-empty">Pick a way of working to see the list.</p>';
    }
    if (chosen.length) {
      html += '<div class="keep-row is-head" aria-hidden="true"><span>Item</span><span>With tokdio</span><span>Usual</span></div>';
    }
    groups.forEach(function (g) {
      html += '<div class="keep-group"><h4>' + escapeHtml(g) + "</h4>";
      html += '<div class="keep-rows" role="list" aria-label="' + escapeHtml(g) + '">';
      byGroup[g].forEach(function (it) {
        seen[it.text] = true;
        var isNew = Object.keys(previous).length && !previous[it.text];
        html +=
          '<div class="keep-row' + (isNew ? " is-new" : "") + '" role="listitem">' +
          "<span>" + escapeHtml(it.text) + "</span>" +
          '<span><span class="sr-only">With tokdio: yours at hand-over.</span><span aria-hidden="true">' + MARKS.us + "</span></span>" +
          '<span><span class="sr-only">Usual outsourced project: ' + SR[it.usual] + '.</span><span aria-hidden="true">' + MARKS[it.usual] + "</span></span>" +
          "</div>";
      });
      html += "</div></div>";
    });
    groupsEl.innerHTML = html;
    previous = seen;
  }

  if (builder && groupsEl) {
    builder.addEventListener("change", function () {
      render();
    });
    builder.addEventListener("submit", function (e) {
      e.preventDefault();
    });
    render();
  }
})();

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------------- Sample run: the terminal ---------------- */

  // Sample content: an invented piece of work, used only to show how a run reads.
  var STAGES = [
    {
      name: "Understand",
      week: "wk 1",
      lines: [
        { who: "engineer", text: "Call with you. Goal written down: customers stop seeing the checkout error." },
        { who: "agents", text: "Read the checkout code, 14 months of error reports and 6 tickets." },
        { who: "agents", text: "Three likely causes listed, with the evidence for each." },
        { who: "engineer", text: "Account of the work written in plain words." },
      ],
      gate: { prompt: "Your decision: is this the work?", button: "Confirm the account", done: "Confirmed by you" },
    },
    {
      name: "Scope",
      week: "wk 1",
      lines: [
        { who: "engineer", text: "Work split into 4 pieces, each with the check that proves it." },
        { who: "agents", text: "Plan and tests drafted for each piece." },
        { who: "record", text: "Estimate of time and cost, in writing. Nothing built yet." },
      ],
      gate: { prompt: "Your decision: build this scope?", button: "Approve the scope", done: "Scope approved by you" },
    },
    {
      name: "Build",
      week: "wk 2",
      lines: [
        { who: "agents", text: "Piece 1 of 4: change written, tests run.", result: "passed", ok: true },
        { who: "agents", text: "Piece 2 of 4: attempt 1.", result: "failed, recorded", ok: false },
        { who: "engineer", text: "Takes over piece 2 and narrows the plan." },
        { who: "agents", text: "Piece 2 of 4: attempt 2.", result: "passed", ok: true },
        { who: "agents", text: "Pieces 3 and 4: changes written, tests run.", result: "passed", ok: true },
      ],
    },
    {
      name: "Verify",
      week: "wk 2",
      lines: [
        { who: "check", text: "Your tests: 212 run.", result: "212 passed", ok: true },
        { who: "check", text: "Separate review: 1 issue found, sent back, fixed.", result: "resolved", ok: true },
        { who: "engineer", text: "Reads the results. Ready to show you." },
      ],
    },
    {
      name: "Hand over",
      week: "wk 3",
      lines: [
        { who: "record", text: "Change, checks, cost and all 6 attempts attached." },
        { who: "engineer", text: "Walks you through the change and answers for it." },
      ],
      gate: { prompt: "Your decision: accept the work?", button: "Accept the work", done: "Accepted by you" },
    },
  ];

  var body = document.getElementById("terminal-body");
  var empty = document.getElementById("terminal-empty");
  var statusEl = document.getElementById("terminal-status");
  var runButton = document.getElementById("run-toggle");
  var restartButton = document.getElementById("run-restart");
  var steps = Array.prototype.slice.call(document.querySelectorAll("#steps .step"));

  var stage = 0; // stage being played
  var line = -1; // -1 = stage header not yet written
  var playing = false;
  var waiting = false; // waiting at a gate
  var finished = false;
  var timer = null;
  var caret = null;

  function lineDelay() {
    return reduceMotion.matches ? 0 : 520;
  }

  function setStatus(text) {
    statusEl.textContent = text;
  }

  function markSteps() {
    steps.forEach(function (step, i) {
      if (i === stage && !finished) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
      step.classList.toggle("is-done", i < stage || finished);
    });
  }

  function scrollToEnd() {
    body.scrollTop = body.scrollHeight;
  }

  function append(el, animate) {
    if (empty && empty.parentNode) empty.remove();
    if (caret && caret.parentNode) caret.remove();
    if (animate && !reduceMotion.matches) el.classList.add("is-new");
    body.appendChild(el);
    if (playing && !waiting && !finished) {
      caret = caret || document.createElement("span");
      caret.className = "t-caret";
      caret.setAttribute("aria-hidden", "true");
      body.appendChild(caret);
    }
    scrollToEnd();
  }

  function makeLine(week, item) {
    var row = document.createElement("p");
    row.className = "t-line";
    var w = document.createElement("span");
    w.className = "t-week";
    w.textContent = week;
    var who = document.createElement("span");
    who.className = "t-who";
    who.dataset.who = item.who;
    who.textContent = item.who;
    var text = document.createElement("span");
    text.className = "t-text";
    text.textContent = item.text + " ";
    if (item.result) {
      var r = document.createElement("span");
      r.className = item.ok ? "ok" : "fail";
      r.textContent = (item.ok ? "✓ " : "✗ ") + item.result;
      text.appendChild(r);
    }
    row.append(w, who, text);
    return row;
  }

  function makeStageHeader(i) {
    var p = document.createElement("p");
    p.className = "t-line t-stage";
    p.textContent = "stage " + (i + 1) + " of 5 · " + STAGES[i].name.toLowerCase() + " · " + STAGES[i].week;
    return p;
  }

  function makeGate(i, resolved) {
    var g = STAGES[i].gate;
    var box = document.createElement("div");
    box.className = "t-gate";
    var label = document.createElement("span");
    if (resolved) {
      box.classList.add("is-resolved");
      label.textContent = "you · ✓ " + g.done;
      box.appendChild(label);
      return box;
    }
    label.textContent = "you · " + g.prompt;
    var b = document.createElement("button");
    b.type = "button";
    b.textContent = g.button;
    b.addEventListener("click", function () {
      box.classList.add("is-resolved");
      box.replaceChildren();
      var done = document.createElement("span");
      done.textContent = "you · ✓ " + g.done;
      box.appendChild(done);
      waiting = false;
      nextStage();
      if (!finished) {
        playing = true;
        schedule(lineDelay());
      }
      updateRunButton();
    });
    box.append(label, b);
    return box;
  }

  function makeDone() {
    var p = document.createElement("p");
    p.className = "t-line t-done";
    p.textContent = "milestone · first checked change accepted in week 3 · an engineer answers for it";
    return p;
  }

  function nextStage() {
    stage += 1;
    line = -1;
    if (stage >= STAGES.length) {
      finished = true;
      playing = false;
      append(makeDone(), true);
      setStatus("Done · work accepted · stage 5 of 5");
      markSteps();
      updateRunButton();
      return;
    }
    markSteps();
  }

  function stageStatus(extra) {
    setStatus("Stage " + (stage + 1) + " of 5 · " + STAGES[stage].name + " · " + extra);
  }

  function tick() {
    timer = null;
    if (!playing || waiting || finished) return;
    var s = STAGES[stage];

    if (line === -1) {
      append(makeStageHeader(stage), true);
      stageStatus("running");
      markSteps();
      line = 0;
      return schedule(lineDelay());
    }

    if (line < s.lines.length) {
      append(makeLine(s.week, s.lines[line]), true);
      line += 1;
      return schedule(lineDelay());
    }

    if (s.gate) {
      waiting = true;
      if (caret && caret.parentNode) caret.remove();
      append(makeGate(stage, false), true);
      stageStatus("waiting for you: " + s.gate.button.toLowerCase());
      updateRunButton();
      return;
    }

    nextStage();
    if (!finished) schedule(lineDelay());
  }

  function schedule(ms) {
    clearTimeout(timer);
    if (ms === 0) {
      // Reduced motion: no travel, the state changes at once.
      timer = null;
      tick();
    } else {
      timer = setTimeout(tick, ms);
    }
  }

  function updateRunButton() {
    if (finished) runButton.textContent = "Run again";
    else if (waiting) runButton.textContent = "Waiting for you";
    else runButton.textContent = playing ? "Pause" : stage === 0 && line === -1 ? "Run" : "Resume";
    runButton.disabled = waiting && !finished;
  }

  function reset() {
    clearTimeout(timer);
    timer = null;
    body.replaceChildren();
    caret = null;
    stage = 0;
    line = -1;
    playing = false;
    waiting = false;
    finished = false;
    markSteps();
  }

  function play() {
    if (finished) reset();
    playing = true;
    updateRunButton();
    schedule(reduceMotion.matches ? 0 : 200);
  }

  function pause() {
    playing = false;
    clearTimeout(timer);
    timer = null;
    if (caret && caret.parentNode) caret.remove();
    stageStatus("paused");
    updateRunButton();
  }

  runButton.addEventListener("click", function () {
    if (playing) pause();
    else play();
  });

  restartButton.addEventListener("click", function () {
    reset();
    play();
  });

  // Jump: write every earlier stage at once, with its decisions made, then run the chosen one.
  function jumpTo(target) {
    reset();
    for (var i = 0; i < target; i++) {
      append(makeStageHeader(i), false);
      STAGES[i].lines.forEach(function (item) {
        append(makeLine(STAGES[i].week, item), false);
      });
      if (STAGES[i].gate) append(makeGate(i, true), false);
    }
    stage = target;
    line = -1;
    markSteps();
    play();
  }

  steps.forEach(function (step, i) {
    step.querySelector(".step-button").addEventListener("click", function () {
      jumpTo(i);
    });
  });

  markSteps();
  updateRunButton();

  // Start once, when the run is on screen, unless the visitor prefers less motion.
  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var started = false;
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !started) {
            started = true;
            observer.disconnect();
            if (!playing && stage === 0 && line === -1) play();
          }
        });
      },
      { threshold: 0.45 },
    );
    observer.observe(body);
  }

  /* ---------------- Builder: assemble the work, see the brief ---------------- */

  var form = document.getElementById("builder");
  var workText = document.getElementById("work-text");
  var workError = document.getElementById("work-error");
  var workCount = document.getElementById("work-count");
  var briefBody = document.getElementById("brief-body");
  var briefStatus = document.getElementById("brief-status");
  var sent = false;

  var KINDS = {
    broken: {
      title: "A recurring fault, fixed and checked",
      example: "For example: customers see an error at checkout about once a day.",
    },
    build: {
      title: "A new feature, scoped and built",
      example: "For example: add online booking to our website.",
    },
    update: {
      title: "Old code, moved to a supported version",
      example: "For example: move our app to a supported version without breaking it.",
    },
    backlog: {
      title: "A backlog, cleared one item at a time",
      example: "For example: clear the oldest items on our list of fixes.",
    },
  };

  var CHECK_NAMES = {
    tests: "automated tests",
    staging: "a staging copy",
    review: "a review of each change",
    monitoring: "error reports",
  };

  var GATE_NAMES = {
    live: "what goes live",
    money: "anything touching money, customers or contracts",
    each: "each piece before the next starts",
  };

  var AMOUNT_NAMES = { one: "One piece", few: "A few pieces", flow: "A steady flow, every month" };

  function values(name) {
    return Array.prototype.slice
      .call(form.querySelectorAll('input[name="' + name + '"]:checked'))
      .map(function (el) {
        return el.value;
      });
  }

  function sentenceCase(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function listJoin(items) {
    if (items.length <= 1) return items.join("");
    return items.slice(0, -1).join(", ") + " and " + items[items.length - 1];
  }

  function compute() {
    var kind = values("kind")[0] || "broken";
    var amount = values("amount")[0] || "one";
    var checks = values("checks");
    var gates = values("gates");
    var n = checks.length;
    var r = { kind: kind, amount: amount, checks: checks, gates: gates };

    if (amount === "flow") {
      if (n >= 3) {
        r.offer = "Factory setup";
        r.why = "A steady flow of work, and most of the checks agents need are already there.";
        r.then = "Then: a managed factory, if you would rather we ran it.";
        r.milestone = "Agents working in your code host, with their record, in week three";
      } else {
        r.offer = "Readiness audit";
        r.why = "A steady flow of work, but agents need checks to work safely, and some are missing.";
        r.then = "Then: factory setup, once the missing checks are in.";
        r.milestone = "Written readiness report in week two";
      }
    } else if (amount === "few" && n <= 1) {
      r.offer = "Readiness audit";
      r.why = "Several pieces of work, and few checks yet to catch a mistake.";
      r.then = "Then: delivery at a fixed price, piece by piece.";
      r.milestone = "Written readiness report in week two";
    } else {
      r.offer = "Delivery at a fixed price";
      r.why = amount === "few" ? "A few related pieces, each with an end." : "One clear piece of work with an end.";
      r.then = n === 0 ? "We would add a basic check as part of the first piece." : "Each piece scoped and priced before it starts.";
      r.milestone =
        n === 0
          ? "First checked change accepted by you in week four, after a basic check is added"
          : "First checked change accepted by you in week three";
    }

    if (kind === "backlog") r.route = "Scope once, then Build → Verify → Hand over for each item";
    else if (amount === "flow") r.route = "Understand once, then Scope → Build → Verify → Hand over for each piece";
    else r.route = "Understand → Scope → Build → Verify → Hand over";

    var missing = Object.keys(CHECK_NAMES).filter(function (k) {
      return checks.indexOf(k) === -1;
    });
    r.add = missing.length
      ? sentenceCase(listJoin(missing.map(function (k) { return CHECK_NAMES[k]; })))
      : "Nothing first: your checks are in place";
    r.gateText = ["The scope and the estimate"]
      .concat(gates.map(function (k) { return GATE_NAMES[k]; }))
      .join("; ");
    r.title = KINDS[kind].title;
    return r;
  }

  function text(id, value) {
    document.getElementById(id).textContent = value;
  }

  function render(animate) {
    var r = compute();
    text("brief-title", r.title);
    text("brief-offer", r.offer);
    text("brief-peek-offer", r.offer);
    text("brief-why", r.why);
    text("brief-then", r.then);
    text("brief-checks", r.checks.length + " of 4");
    text("brief-add", r.add);
    text("brief-route", r.route);
    text("brief-gates", r.gateText);
    text("brief-milestone", r.milestone + " (sample timing)");
    var bars = document.querySelectorAll("#brief-meter span");
    Array.prototype.forEach.call(bars, function (bar, i) {
      bar.classList.toggle("is-on", i < r.checks.length);
    });
    workText.placeholder = KINDS[r.kind].example;
    if (animate && !reduceMotion.matches) {
      briefBody.classList.remove("is-changing");
      void briefBody.offsetWidth;
      briefBody.classList.add("is-changing");
    }
    return r;
  }

  function briefText() {
    var r = compute();
    var checks = r.checks.length
      ? r.checks.map(function (k) { return CHECK_NAMES[k]; }).join(", ")
      : "none yet";
    return [
      "The work: " + workText.value.trim(),
      "",
      "Kind of work: " + r.title,
      "How much: " + AMOUNT_NAMES[r.amount],
      "Checks we have today: " + checks,
      "We decide: " + r.gateText,
      "",
      "Suggested start: " + r.offer + ". " + r.then,
      "",
      "Sent from the tokdio brief builder.",
    ].join("\n");
  }

  form.addEventListener("change", function (event) {
    if (event.target === workText) return;
    briefStatus.textContent = "";
    briefStatus.classList.remove("is-ok");
    render(true);
  });

  workText.addEventListener("input", function () {
    workCount.textContent = workText.value.length + " / 400";
    if (workText.value.trim()) {
      workError.textContent = "";
      workText.removeAttribute("aria-invalid");
    }
    sent = false;
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!workText.value.trim()) {
      workError.textContent = "Describe the work in a sentence, so we know what to reply about.";
      workText.setAttribute("aria-invalid", "true");
      workText.focus();
      return;
    }
    var r = compute();
    sent = true;
    window.location.href =
      "mailto:mission@tokdio.com?subject=" +
      encodeURIComponent("Tell us the work: " + r.title) +
      "&body=" +
      encodeURIComponent(briefText());
    briefStatus.classList.remove("is-ok");
    briefStatus.textContent =
      "Your email app should open with the brief, addressed to mission@tokdio.com. If it did not, copy the brief and send it there.";
  });

  document.getElementById("copy-brief").addEventListener("click", function () {
    if (!workText.value.trim()) {
      workError.textContent = "Describe the work in a sentence first, so the brief says what it is about.";
      workText.setAttribute("aria-invalid", "true");
      workText.focus();
      return;
    }
    var value = briefText();
    function ok() {
      briefStatus.classList.add("is-ok");
      briefStatus.textContent = "Brief copied. Paste it into an email to mission@tokdio.com.";
    }
    function fail() {
      briefStatus.classList.remove("is-ok");
      briefStatus.textContent = "Copying did not work in this browser. Email mission@tokdio.com and describe the work there.";
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(value).then(ok, fail);
    } else {
      var ta = document.createElement("textarea");
      ta.value = value;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      var done = false;
      try {
        done = document.execCommand("copy");
      } catch (e) {
        done = false;
      }
      ta.remove();
      if (done) ok();
      else fail();
    }
  });

  // Offer cards preset the builder so the brief suggests that offer.
  var PRESETS = {
    audit: { amount: "flow", checks: [] },
    setup: { amount: "flow", checks: ["tests", "staging", "review"] },
    managed: { amount: "flow", checks: ["tests", "staging", "review", "monitoring"] },
    delivery: { amount: "one", checks: ["tests"] },
  };

  document.querySelectorAll("[data-offer-link]").forEach(function (link) {
    link.addEventListener("click", function () {
      var p = PRESETS[link.dataset.offerLink];
      if (!p) return;
      form.querySelector('input[name="amount"][value="' + p.amount + '"]').checked = true;
      form.querySelectorAll('input[name="checks"]').forEach(function (box) {
        box.checked = p.checks.indexOf(box.value) !== -1;
      });
      render(true);
    });
  });

  window.addEventListener("beforeunload", function (event) {
    if (workText.value.trim() && !sent) {
      event.preventDefault();
      event.returnValue = "";
    }
  });

  render(false);
})();
