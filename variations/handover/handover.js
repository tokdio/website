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
  var builder = document.getElementById("builder");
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
      var way = readState().way;
      var sel = document.getElementById("brief-way");
      if (sel) sel.value = way;
    });
    builder.addEventListener("submit", function (e) {
      e.preventDefault();
    });
    render();
  }

  /* ---------- offer links preselect the way of working ---------- */
  var briefWay = document.getElementById("brief-way");
  document.querySelectorAll("[data-way]").forEach(function (a) {
    a.addEventListener("click", function () {
      if (briefWay) briefWay.value = a.getAttribute("data-way");
    });
  });

  /* ---------- tell us the work: prepare an email ---------- */
  var brief = document.getElementById("brief");
  if (brief) {
    var work = document.getElementById("brief-work");
    var workError = document.getElementById("brief-work-error");
    var status = document.getElementById("brief-status");

    work.addEventListener("input", function () {
      if (work.value.trim()) {
        work.removeAttribute("aria-invalid");
        workError.textContent = "";
      }
    });

    brief.addEventListener("submit", function (e) {
      e.preventDefault();
      status.textContent = "";
      if (!work.value.trim()) {
        work.setAttribute("aria-invalid", "true");
        workError.textContent = "Write a sentence about the work so we know where to start.";
        work.focus();
        return;
      }
      var wayText = briefWay.options[briefWay.selectedIndex].text;
      var decide = document.getElementById("brief-decide").value.trim();
      var body =
        "The work:\n" + work.value.trim() + "\n\n" +
        "Way of working: " + wayText + "\n" +
        "What I want to decide myself: " + (decide || "(not stated)") + "\n";
      var href =
        "mailto:mission@tokdio.com?subject=" +
        encodeURIComponent("Tell us the work: " + wayText) +
        "&body=" + encodeURIComponent(body);
      window.location.href = href;
      status.textContent =
        "We asked your email app to open a draft to mission@tokdio.com. Nothing is sent until you press send there. If no draft opened, write to mission@tokdio.com.";
    });
  }
})();
