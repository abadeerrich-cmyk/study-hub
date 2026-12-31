(function () {
  "use strict";

  var DATA = window.STUDY || {};
  var SUBJECTS = Array.isArray(DATA.subjects) ? DATA.subjects : [];
  var STORE_KEY = "studyhub.progress.v1";
  var SEEDS_KEY = "studyhub.seeds.v1";
  var UNTICKED_KEY = "studyhub.unticked.v1";
  /* Older tick-store names. Anything found under these is merged into STORE_KEY
     on load, so a rename can never orphan ticks he already has. */
  var LEGACY_KEYS = ["studyhub.done.v1", "studyhub.progress", "studyhub.ticks.v1"];
  var COMPONENTS = [
    ["coursework", "Coursework"],
    ["midterm", "Midterm"]
  ];
  var PAGE = document.body.getAttribute("data-page") || "home";
  var BACK = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var app = document.getElementById("app");
  var progress = readProgress();

  /* ---------- storage ---------- */

  /* The tick store. STORE_KEY is fixed for the life of the site: it is never
     derived from the build, the asset version or the topic list, so a push can
     never orphan stored ticks. LEGACY_KEYS are older names we have used or may
     have used; anything found there is merged in, never thrown away. */
  function readProgress() {
    var out = {};
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      if (parsed && typeof parsed === "object") out = parsed;
    } catch (err) {}
    LEGACY_KEYS.forEach(function (key) {
      try {
        var rawOld = window.localStorage.getItem(key);
        if (!rawOld) return;
        var old = JSON.parse(rawOld);
        if (!old || typeof old !== "object") return;
        Object.keys(old).forEach(function (id) {
          if (!Array.isArray(old[id])) return;
          if (!Array.isArray(out[id])) out[id] = [];
          old[id].forEach(function (t) {
            if (out[id].indexOf(t) === -1) out[id].push(t);
          });
        });
      } catch (err) {}
    });
    return out;
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(progress));
    } catch (err) {
      /* storage blocked in the browser */
    }
  }

  function doneList(id) {
    if (!Array.isArray(progress[id])) progress[id] = [];
    return progress[id];
  }

  function readSet(key) {
    try {
      var raw = window.localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (err) {
      return {};
    }
  }

  function writeSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* storage blocked in the browser */
    }
  }

  /* ---------- topics he finished before the site existed ----------
     A subject can carry a seedDone block: source labels, or an explicit list of
     topic names, to keep ticked. The seed only ever adds: it runs on every load
     and re-adds a seeded topic that is missing, which is what repairs a wiped
     or overwritten store. A topic he unticks himself is recorded in UNTICKED_KEY
     and is left alone from then on.
     The tick keys are added to whatever is already stored, never replacing it,
     and the seed is recorded as applied so a topic he unticks later stays
     unticked. The seed only adds; it never removes a tick. */

  function applySeeds() {
    var applied = readSet(SEEDS_KEY);
    var unticked = readSet(UNTICKED_KEY);
    var added = 0;
    SUBJECTS.forEach(function (s) {
      var seeds = !s.seedDone ? [] : (Array.isArray(s.seedDone) ? s.seedDone : [s.seedDone]);
      seeds.forEach(function (seed) {
        if (!seed) return;
        var wanted = seed.sources || [];
        var named = seed.topics || [];
        var list = doneList(s.id);
        (s.topics || []).forEach(function (t) {
          var key = t.k || t.t;
          var bySource = wanted.length && wanted.indexOf(t.source) !== -1;
          var byName = named.length && (named.indexOf(key) !== -1 || named.indexOf(t.t) !== -1);
          if (!bySource && !byName) return;
          if (unticked[key]) return;
          if (list.indexOf(key) === -1) {
            list.push(key);
            added += 1;
          }
        });
        if (seed.id) applied[seed.id] = true;
      });
    });
    writeSet(SEEDS_KEY, applied);
    if (added) {
      saveProgress();
      markTs(Date.now());
      pushSoon();
    }
    return added;
  }

  /* ---------- sync between devices ----------
     Ticks live in localStorage first and always work offline.
     When a sync id exists they are also copied to a small JSON store,
     debounced, and the id travels in the URL as ?p=<id>. */

  var SYNC_API = "https://api.restful-api.dev/objects";
  var SYNC_NAME = "study-hub-progress";
  var SYNC_ID_KEY = "studyhub.syncid.v1";
  var SYNC_TS_KEY = "studyhub.syncts.v1";
  var syncId = null;
  var syncTimer = null;
  var syncState = "off";        // off | saving | saved | error
  var touched = false;
  var creating = false;
  var inFlight = false;
  var dirty = false;

  function lsGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }

  function lsSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) {}
  }

  function localTs() {
    var n = Number(lsGet(SYNC_TS_KEY));
    return isFinite(n) ? n : 0;
  }

  function markTs(ts) {
    lsSet(SYNC_TS_KEY, String(ts || Date.now()));
  }

  function urlId() {
    try { return new URLSearchParams(window.location.search).get("p"); } catch (err) { return null; }
  }

  function setUrlId(id) {
    try {
      var u = new URL(window.location.href);
      if (u.searchParams.get("p") === id) return;
      u.searchParams.set("p", id);
      window.history.replaceState(null, "", u.toString());
    } catch (err) {}
  }

  function carryParam() {
    if (!syncId) return;
    var links = document.querySelectorAll('a[href$=".html"]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute("href");
      if (href.indexOf("p=") !== -1) continue;
      links[i].setAttribute("href", href + "?p=" + encodeURIComponent(syncId));
    }
  }

  function hasTicks() {
    return Object.keys(progress).some(function (k) {
      return Array.isArray(progress[k]) && progress[k].length;
    });
  }

  function request(url, options) {
    if (typeof window.fetch !== "function") return Promise.reject(new Error("no fetch"));
    var ctrl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = ctrl ? setTimeout(function () { ctrl.abort(); }, 8000) : null;
    var opts = options || {};
    if (ctrl) opts.signal = ctrl.signal;
    return window.fetch(url, opts).then(function (res) {
      if (timer) clearTimeout(timer);
      if (!res.ok) throw new Error("http " + res.status);
      return res.json();
    }, function (err) {
      if (timer) clearTimeout(timer);
      throw err;
    });
  }

  function syncPayload() {
    return JSON.stringify({ name: SYNC_NAME, data: { v: 1, ts: Date.now(), done: progress } });
  }

  /* Merge a remote copy in. It is a union, never a replacement: a remote that
     is stale or empty can add ticks but can never take one away. */
  function adopt(remote) {
    if (!remote || typeof remote !== "object" || !remote.done || typeof remote.done !== "object") return false;
    var changed = false;
    Object.keys(remote.done).forEach(function (k) {
      if (!Array.isArray(remote.done[k])) return;
      if (!Array.isArray(progress[k])) progress[k] = [];
      remote.done[k].forEach(function (t) {
        if (progress[k].indexOf(t) === -1) { progress[k].push(t); changed = true; }
      });
    });
    if (changed) saveProgress();
    var ts = Number(remote.ts) || 0;
    if (ts > localTs()) markTs(ts);
    /* Also report when the remote is missing something we hold, so the caller
       can push a repaired copy up instead of leaving a thin remote in place. */
    var missing = false;
    Object.keys(progress).forEach(function (k) {
      if (!Array.isArray(progress[k])) return;
      var theirs = Array.isArray(remote.done[k]) ? remote.done[k] : [];
      progress[k].forEach(function (t) {
        if (theirs.indexOf(t) === -1) missing = true;
      });
    });
    return changed || missing;
  }

  function pushNow() {
    if (true) return; /* local only, see startSync */
    if (!syncId) { pushSoon(); return; }
    if (inFlight) { dirty = true; return; }
    inFlight = true;
    syncState = "saving";
    updateSyncLine();
    var body = syncPayload();
    request(SYNC_API + "/" + encodeURIComponent(syncId), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: body
    }).then(function () {
      inFlight = false;
      syncState = "saved";
      updateSyncLine();
      if (dirty) { dirty = false; pushNow(); }
    }, function () {
      inFlight = false;
      syncState = "error";
      updateSyncLine();
      if (dirty) { dirty = false; pushNow(); }
    });
  }

  function pushSoon() {
    /* local only, see startSync */
  }

  function createBlob() {
    if (creating) return;
    creating = true;
    syncState = "saving";
    updateSyncLine();
    request(SYNC_API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: syncPayload()
    }).then(function (obj) {
      creating = false;
      if (!obj || !obj.id) {
        syncState = "error";
        updateSyncLine();
        return;
      }
      syncId = String(obj.id);
      lsSet(SYNC_ID_KEY, syncId);
      setUrlId(syncId);
      carryParam();
      syncState = "saved";
      updateSyncLine();
      if (dirty) { dirty = false; pushNow(); }
    }, function () {
      creating = false;
      syncState = "error";
      updateSyncLine();
    });
  }

  function pullRemote() {
    if (true) return; /* local only, see startSync */
    if (!syncId) return;
    request(SYNC_API + "/" + encodeURIComponent(syncId)).then(function (obj) {
      var remote = obj && obj.data;
      if (touched || !remote) { syncState = "saved"; updateSyncLine(); return; }
      var remoteTs = Number(remote.ts) || 0;
      var changed = adopt(remote);
      if (changed) render();
      if (hasTicks() && (changed || remoteTs < localTs())) pushNow();
      syncState = "saved";
      updateSyncLine();
    }, function () {
      syncState = "error";
      updateSyncLine();
    });
  }

  function updateSyncLine() {
    var line = document.getElementById("syncline");
    if (line) {
      if (syncId && syncState === "error") {
        line.innerHTML = "Ticks are saved here; syncing is offline right now.";
      } else if (syncId) {
        line.innerHTML = 'Ticks are saved here and synced through <button type="button" class="linkish" id="copylink">this link</button>.';
      } else {
        line.innerHTML = "Your ticks are saved in this browser only.";
      }
    }
    carryParam();
  }

  /* Ticks stay on the device. The old remote copy store rejected any realistic
     set of ticks (HTTP 500 once the payload passed about a kilobyte), so it
     never held a real set, and a thin remote could only ever overwrite what the
     device already had. Off until there is a store that really holds them. */
  function startSync() {
    syncState = "off";
    updateSyncLine();
  }

  /* ---------- helpers ---------- */

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function todayISO() {
    return new Intl.DateTimeFormat("en-CA", {
      timeZone: "Africa/Cairo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).format(new Date());
  }

  function daysUntil(iso) {
    var a = todayISO().split("-").map(Number);
    var b = String(iso).split("-").map(Number);
    return Math.round((Date.UTC(b[0], b[1] - 1, b[2]) - Date.UTC(a[0], a[1] - 1, a[2])) / 86400000);
  }

  function formatDate(iso) {
    var p = String(iso).split("-").map(Number);
    var date = new Date(Date.UTC(p[0], p[1] - 1, p[2], 12));
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
      timeZone: "UTC"
    }).format(date);
  }

  function fmtTime(hhmm) {
    var parts = String(hhmm || "").split(":");
    var h = Number(parts[0]);
    if (!hhmm || isNaN(h)) return "";
    var m = parts[1] || "00";
    var suffix = h >= 12 ? "PM" : "AM";
    var h12 = h % 12 === 0 ? 12 : h % 12;
    return h12 + ":" + m + " " + suffix;
  }

  function timeRange(s) {
    var start = fmtTime(s.exam && s.exam.time);
    var end = fmtTime(s.exam && s.exam.end);
    if (start && end) return start + " \u2013 " + end;
    return start || "";
  }

  function shortDate(iso) {
    var p = String(iso).split("-").map(Number);
    var date = new Date(Date.UTC(p[0], p[1] - 1, p[2], 12));
    return new Intl.DateTimeFormat("en-GB", {
      weekday: "short",
      day: "numeric",
      month: "short",
      timeZone: "UTC"
    }).format(date);
  }

  function orderedSubjects() {
    return SUBJECTS.slice().sort(function (a, b) {
      var ax = hasExam(a);
      var bx = hasExam(b);
      if (ax && bx) return String(a.exam.date).localeCompare(String(b.exam.date));
      if (ax) return -1;
      if (bx) return 1;
      return 0;
    });
  }

  function nextExamSubject() {
    var best = null;
    SUBJECTS.forEach(function (s) {
      if (!hasExam(s)) return;
      var n = daysUntil(s.exam.date);
      if (n < 0) return;
      if (!best || n < best.days) best = { subject: s, days: n };
    });
    return best;
  }

  function countdownText(iso) {
    var n = daysUntil(iso);
    if (n > 1) return n + " days left";
    if (n === 1) return "1 day left";
    if (n === 0) return "Final is today";
    return "Final has passed";
  }

  function countdownState(iso) {
    var n = daysUntil(iso);
    if (n < 0) return "passed";
    if (n === 0) return "today";
    if (n <= 3) return "soon";
    return "upcoming";
  }

  function hasExam(s) {
    return !!(s.exam && String(s.exam.date || "").trim());
  }

  function studyTopics(s) {
    return (s.topics || []).filter(function (t) {
      return t.tag !== "reading";
    });
  }

  function stats(s) {
    var list = studyTopics(s);
    var done = doneList(s.id);
    var count = list.filter(function (t) {
      return done.indexOf(t.k || t.t) !== -1;
    }).length;
    return {
      done: count,
      total: list.length,
      pct: list.length ? Math.round((count / list.length) * 100) : 0
    };
  }

  function mark(s, key) {
    var g = (s.grades && s.grades[key]) || {};
    var v = parseFloat(g.value);
    return isNaN(v) ? null : v;
  }

  function fmt(n) {
    var r = Math.round(n * 10) / 10;
    return String(r);
  }

  function prefinal(s) {
    var sum = 0;
    var filled = 0;
    COMPONENTS.forEach(function (c) {
      var v = mark(s, c[0]);
      if (v !== null) {
        sum += v;
        filled += 1;
      }
    });
    return {
      sum: Math.round(sum * 10) / 10,
      filled: filled,
      complete: filled === COMPONENTS.length,
      max: Number(s.prefinalMax) || 50
    };
  }

  /* ---------- what the final has to carry ----------
     A band is a percentage of the whole paper (paperTotal, 100), which is the
     50 marks already banked plus the 50 in the final. So the final mark a band
     still needs is the band minus the banked mark, and anything above the
     final's own maximum is out of reach rather than a number to chase. */

  var BANDS_FALLBACK = [
    { label: "A+", min: 95 }, { label: "A", min: 90 }, { label: "A-", min: 85 },
    { label: "B+", min: 80 }, { label: "B", min: 75 }, { label: "B-", min: 70 },
    { label: "C+", min: 65 }, { label: "C", min: 60 }, { label: "C-", min: 55 },
    { label: "D", min: 50 }
  ];

  function bands() {
    return DATA.bands && DATA.bands.length ? DATA.bands : BANDS_FALLBACK;
  }

  function bandMin(label) {
    var list = bands();
    for (var i = 0; i < list.length; i++) {
      if (list[i].label === label) return Number(list[i].min);
    }
    return null;
  }

  function finalMax(s) {
    var f = (s.grades && s.grades.final) || {};
    var m = parseFloat(f.max);
    return isNaN(m) ? 50 : m;
  }

  function need(s, label) {
    var min = bandMin(label);
    if (min === null) return null;
    var pf = prefinal(s);
    var n = Math.round((min - pf.sum) * 10) / 10;
    return { label: label, need: n, banked: pf.sum, max: finalMax(s), reachable: n <= finalMax(s) + 0.001 };
  }

  function needText(n) {
    if (!n) return "\u2014";
    return n.reachable ? fmt(n.need) : "out of reach";
  }

  function focusOrder() {
    return SUBJECTS.slice().sort(function (a, b) {
      var d = prefinal(a).sum - prefinal(b).sum;
      if (d) return d;
      var da = (a.exam && a.exam.date) || "9999-99-99";
      var db = (b.exam && b.exam.date) || "9999-99-99";
      return da < db ? -1 : da > db ? 1 : 0;
    });
  }

  function bandsLine(s) {
    var wanted = ["A", "B", "C"];
    var cells = wanted.map(function (label) {
      var n = need(s, label);
      if (!n) return "";
      return '<span class="band' + (n.reachable ? "" : " is-out") + '">' + esc(label) +
        " <b>" + esc(needText(n)) + "</b></span>";
    }).filter(Boolean).join('<span class="dot">\u00b7</span>');
    if (!cells) return "";
    return '<div class="bands">' +
      '<span class="bands-k">Final mark needed</span>' +
      '<span class="bands-v">' + cells + "</span>" +
      "</div>";
  }

  function focusCard() {
    var rows = focusOrder().map(function (s) {
      var pf = prefinal(s);
      var a = need(s, "A");
      var c = need(s, "C");
      return '<li class="focus-row">' +
        '<div class="focus-top">' +
        '<a class="focus-name" href="' + href(s) + '"><em>' + esc(s.code || "") + "</em>" +
        esc(s.short || s.en) + "</a>" +
        '<span class="focus-date">' + esc(hasExam(s) ? shortDate(s.exam.date) : "no date yet") + "</span>" +
        "</div>" +
        '<div class="focus-meta">' +
        '<span class="focus-banked">' + fmt(pf.sum) + " banked</span>" +
        '<span class="focus-need' + (a && !a.reachable ? " is-out" : "") + '">A <b>' + esc(needText(a)) + "</b></span>" +
        '<span class="focus-need' + (c && !c.reachable ? " is-out" : "") + '">C <b>' + esc(needText(c)) + "</b></span>" +
        "</div></li>";
    }).join("");
    return '<section class="card focus">' +
      '<div class="card-title"><h2>What the final has to carry</h2><span class="mini">hardest first</span></div>' +
      '<p class="focus-lead">A grade is a percentage of the ' + esc(String(DATA.paperTotal || 100)) +
      "-mark paper: the 50 you already have plus the 50 in the final. Ordered by how much of the final each one still needs, so the top row is the one that has to carry most.</p>" +
      '<ul class="focus-list">' + rows + "</ul>" +
      "</section>";
  }

  function overall() {
    var done = 0;
    var total = 0;
    SUBJECTS.forEach(function (s) {
      var st = stats(s);
      done += st.done;
      total += st.total;
    });
    return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function subjectById(id) {
    for (var i = 0; i < SUBJECTS.length; i++) {
      if (SUBJECTS[i].id === id) return SUBJECTS[i];
    }
    return null;
  }

  function href(s) {
    return s.id + ".html";
  }

  /* ---------- pieces ---------- */

  function ring(pct, label, size) {
    var r = 52;
    var c = 2 * Math.PI * r;
    var offset = c * (1 - pct / 100);
    return (
      '<div class="ring-wrap">' +
      '<svg class="ring" viewBox="0 0 120 120" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<circle class="track" cx="60" cy="60" r="' + r + '"></circle>' +
      '<circle class="fill" cx="60" cy="60" r="' + r + '" data-ring-fill style="--ring-c:' + c.toFixed(1) + ';stroke-dasharray:' + c.toFixed(1) + ';stroke-dashoffset:' + offset.toFixed(1) + '"></circle>' +
      "</svg>" +
      '<div class="ring-center"><span class="ring-pct" data-ring-pct>' + pct + "%</span></div>" +
      '<span class="ring-label">' + esc(label) + "</span>" +
      "</div>"
    );
  }

  function brandBlock(title, sub) {
    return (
      '<div class="bar-side">' +
      '<span class="mark" aria-hidden="true"><svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>' +
      "<span><span class=\"bar-title\">" + esc(title) + '</span><span class="bar-sub">' + esc(sub) + "</span></span>" +
      "</div>"
    );
  }

  function footer() {
    return (
      '<footer class="foot">' +
      '<span id="syncline">Your ticks are saved in this browser only.</span>' +
      '<button type="button" class="reset" id="reset">Reset progress</button>' +
      "</footer>"
    );
  }

  function notice() {
    var missingDates = SUBJECTS.filter(function (s) { return !hasExam(s); }).length;
    var missingGrades = SUBJECTS.filter(function (s) {
      return !prefinal(s).complete;
    }).length;
    if (!missingDates && !missingGrades) return "";
    var parts = [];
    if (missingDates) {
      parts.push(missingDates === SUBJECTS.length ? "No final exam date is set yet." : "Final exam dates for " + missingDates + " subjects.");
    }
    if (missingGrades) {
      parts.push(missingGrades === 1 ? "Coursework for one subject." : "Coursework for " + missingGrades + " subjects.");
    }
    return (
      '<div class="notice">' +
      '<span class="notice-icon" aria-hidden="true">!</span>' +
      "<p><strong>Still to fill in.</strong> " + parts.join(" ") + " Anything you add shows up here on its own; the topic lists below are what is recorded so far.</p>" +
      "</div>"
    );
  }

  /* ---------- home ---------- */

  function tile(s, isNext, index) {
    var st = stats(s);
    var pf = prefinal(s);
    var pillClass = "pill";
    if (hasExam(s)) {
      var cstate = countdownState(s.exam.date);
      if (cstate === "soon" || cstate === "today" || cstate === "passed") pillClass += " pill--" + cstate;
      else if (isNext) pillClass += " pill--live";
    }
    var pill = hasExam(s)
      ? '<span class="' + pillClass + '">' + esc(countdownText(s.exam.date)) + "</span>"
      : '<span class="pill">No date yet</span>';
    var when = hasExam(s)
      ? '<span class="tile-when">' + esc(shortDate(s.exam.date)) + (s.exam.time ? " · " + esc(fmtTime(s.exam.time)) : "") + "</span>"
      : '<span class="tile-when is-empty">Date not set yet</span>';
    return (
      '<a class="tile rise' + (isNext ? " is-next" : "") + '" href="' + href(s) + '" style="--i:' + (index || 0) + '">' +
      '<div class="tile-top"><span class="tile-code">' + esc(s.code || "") + "</span>" + pill + "</div>" +
      "<h3>" + esc(s.en) + "</h3>" +
      '<span class="tile-en">' + esc(s.instructor || "") + "</span>" +
      when +
      '<div class="tile-scores">' +
      '<div class="tile-score"><span class="tile-score-label">Before final</span>' +
      '<span class="tile-score-value' + (pf.complete ? "" : " is-partial") + '">' + fmt(pf.sum) + "<i>/ " + esc(String(pf.max)) + "</i></span></div>" +
      '<div class="tile-score"><span class="tile-score-label">Topics done</span>' +
      '<span class="tile-score-value" data-tile-pct="' + esc(s.id) + '">' + st.pct + "<i>%</i></span></div>" +
      "</div>" +
      '<div class="bar-line"><span data-tile-bar="' + esc(s.id) + '" style="width:' + st.pct + '%"></span></div>' +
      "</a>"
    );
  }

  function nextCard(nx) {
    if (!nx) return "";
    var s = nx.subject;
    var n = nx.days;
    var side = n > 0
      ? '<span class="next-count">' + n + '</span><span class="next-unit">' + (n === 1 ? "day left" : "days left") + "</span>"
      : '<span class="next-unit">' + esc(countdownText(s.exam.date)) + "</span>";
    return (
      '<a class="next card rise" href="' + href(s) + '">' +
      '<div class="next-main">' +
      '<span class="next-eyebrow">Next exam' + (s.code ? " · " + esc(s.code) : "") + "</span>" +
      "<h2>" + esc(s.en) + "</h2>" +
      '<p class="next-when">' + esc(formatDate(s.exam.date)) + (timeRange(s) ? " · " + esc(timeRange(s)) : "") + "</p>" +
      "</div>" +
      '<div class="next-side">' + side + "</div>" +
      "</a>"
    );
  }


  function renderHome() {
    var o = overall();
    var withDate = SUBJECTS.filter(hasExam).length;
    var nx = nextExamSubject();
    var list = orderedSubjects();
    app.innerHTML =
      '<div class="bar">' +
      brandBlock("Finals plan", DATA.term || "") +
      '<div class="bar-actions"><a class="back" href="plan.html">Study plan</a></div>' +
      "</div>" +
      '<section class="hero rise">' +
      '<span class="eyebrow"><i></i>' + esc(DATA.student || "") + " · " + esc(formatDate(todayISO())) + "</span>" +
      '<h1 class="display">Finals <span class="grad">plan</span></h1>' +
      '<p class="lede">Every subject has its own page: the final exam date, what to study, and your grades. Open a subject and tick off what you have finished.</p>' +
      "</section>" +
      nextCard(nx) +
      '<section class="summary card">' +
      ring(o.pct, "of the syllabus", 158) +
      '<div class="stats">' +
      '<div class="stat"><span class="stat-value">' + SUBJECTS.length + '</span><span class="stat-label">subjects</span></div>' +
      '<div class="stat"><span class="stat-value">' + withDate + " of " + SUBJECTS.length + '</span><span class="stat-label">final dates set</span></div>' +
      '<div class="stat"><span class="stat-value">' + o.done + " of " + o.total + '</span><span class="stat-label">topics done</span></div>' +
      "</div>" +
      "</section>" +
      notice() +
      focusCard() +
      '<section>' +
      '<div class="sec-head"><h2>Subjects</h2><span>by exam date</span></div>' +
      '<div class="tiles">' +
      list.map(function (x, i) { return tile(x, nx && nx.subject.id === x.id, i); }).join("") +
      "</div>" +
      "</section>" +
      footer();
  }


  /* ---------- subject page ---------- */

  /* Topic list. A subject whose topics carry a g field is shown in sets:
     every run of the same g becomes its own block with a small heading, so the
     topics that came from one section file sit together. A run marked "lecture"
     is headed as lecture-only. Subjects without g stay a flat list. */
  function topicSets(s) {
    var topics = s.topics || [];
    var grouped = topics.some(function (t) { return t.g; });
    if (!grouped) {
      return '<ul class="topics">' +
        topics.map(function (t, i) { return topicRow(s, t, i); }).join("") + "</ul>";
    }
    var out = "", cur = null, rows = "";
    function flush() {
      if (cur === null) return;
      var isSection = /^section/i.test(cur);
      out += '<div class="topic-set' + (isSection ? "" : " topic-set--lecture") + '">' +
        '<div class="topic-set-head">' + esc(isSection ? cur : "Only in the lectures") + "</div>" +
        '<ul class="topics">' + rows + "</ul></div>";
    }
    topics.forEach(function (t, i) {
      var key = t.g || "";
      if (key !== cur) { flush(); cur = key; rows = ""; }
      rows += topicRow(s, t, i);
    });
    flush();
    return out;
  }

  function topicRow(s, topic, index) {
    var tag = topic.tag || "";
    if (tag === "reading") {
      return (
        '<li class="topic topic--static">' +
        '<span class="dash" aria-hidden="true"></span>' +
        '<span class="topic-text">' + esc(topic.t) + "</span>" +
        '<em class="tag tag--read">Reading only</em>' +
        "</li>"
      );
    }
    var key = topic.k || topic.t;
    var checked = doneList(s.id).indexOf(key) !== -1;
    var id = "t-" + s.id + "-" + index;
    return (
      '<li class="topic">' +
      '<input class="topic-input" type="checkbox" id="' + id + '" data-subject="' + esc(s.id) + '" data-topic="' + esc(key) + '"' + (checked ? " checked" : "") + ">" +
      '<label class="topic-label" for="' + id + '">' +
      '<span class="tick" aria-hidden="true"></span>' +
      '<span class="topic-main"><span class="topic-text' + (checked ? " is-done" : "") + '">' + esc(topic.t) + "</span>" +
      (topic.source && !(topic.g && topic.source === "Sections")
        ? '<span class="topic-src">' + esc(topic.source) + "</span>"
        : "") +
      "</span>" +
      (tag === "focus" ? '<em class="tag tag--focus">Focus</em>' : "") +
      "</label>" +
      "</li>"
    );
  }

  function gradesCard(s) {
    var pf = prefinal(s);
    var rows = COMPONENTS.map(function (c) {
      var v = mark(s, c[0]);
      var g = (s.grades && s.grades[c[0]]) || {};
      var max = g.max === 0 || g.max ? String(g.max) : "";
      var shown = v === null ? "\u2014" : fmt(v) + (max ? " / " + max : "");
      return '<li><span>' + esc(c[1]) + "</span>" +
        '<b class="' + (v === null ? "is-empty" : "") + '">' + esc(shown) + "</b></li>";
    }).join("");
    var missing = COMPONENTS.filter(function (c) { return mark(s, c[0]) === null; })
      .map(function (c) { return c[1].toLowerCase(); });
    var note = "";
    if (missing.length === 1) note = missing[0] + " still to add.";
    else if (missing.length > 1) note = missing.slice(0, -1).join(", ") + " and " + missing[missing.length - 1] + " still to add.";
    var cwPart = (s.grades && s.grades.coursework && s.grades.coursework.partial) || "";
    if (cwPart) note = note ? note + " " + cwPart : cwPart;
    if (note) note = note.charAt(0).toUpperCase() + note.slice(1);
    var fin = (s.grades && s.grades.final) || {};
    var fv = parseFloat(fin.value);
    var fMax = fin.max === 0 || fin.max ? String(fin.max) : "50";
    var barPct = Math.max(0, Math.min(100, Math.round((pf.sum / pf.max) * 100)));
    var bd = (s.grades && s.grades.coursework && s.grades.coursework.breakdown) || null;
    var bdHtml = "";
    if (bd) {
      bdHtml =
        '<div class="breakdown">' +
        '<div class="breakdown-head"><span>' + esc(bd.label || "Coursework sheet") + "</span>" +
        "<b>" + esc(bd.total || "") + (bd.scaled ? " \u2192 " + esc(bd.scaled) : "") + "</b></div>" +
        '<ul class="breakdown-items">' +
        (bd.items || []).map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
        "</ul>" +
        (bd.extra
          ? '<div class="breakdown-extra">' +
            '<span class="breakdown-extra-label">' + esc(bd.extra.label || "") + "</span>" +
            '<ul class="breakdown-items">' +
            (bd.extra.items || []).map(function (it) { return "<li>" + esc(it) + "</li>"; }).join("") +
            "</ul></div>"
          : "") +
        "</div>";
    }
    return (
      '<div class="card grades-card">' +
      '<div class="card-title"><h2>Grades</h2><span class="mini">before the final, out of ' + esc(String(pf.max)) + "</span></div>" +
      '<div class="prefinal">' +
      '<div class="prefinal-head"><span>Before the final</span>' +
      "<strong>" + fmt(pf.sum) + "<i>/ " + esc(String(pf.max)) + "</i></strong></div>" +
      '<div class="prefinal-bar"><span style="width:' + barPct + '%"></span></div>' +
      (note ? '<p class="prefinal-note">' + esc(note) + "</p>" : "") +
      '<ul class="components">' + rows + "</ul>" +
      "</div>" +
      '<div class="final-row"><span>Final exam</span>' +
      '<b class="' + (isNaN(fv) ? "is-empty" : "") + '">' + esc(isNaN(fv) ? "\u2014" : fmt(fv)) +
      " <i>/ " + esc(fMax) + "</i></b></div>" +
      bdHtml +
      bandsLine(s) +
      "</div>"
    );
  }



  function paperCard(s) {
    var p = s.paper;
    if (!p) return "";
    var parts = p.parts || [];
    var scope = p.scope || null;
    if (!parts.length && !scope) {
      if (!p.note) return "";
      return '<section class="card paper">' +
        '<div class="card-title"><h2>Final exam</h2></div>' +
        '<p class="paper-note">' + esc(p.note) + "</p>" +
        "</section>";
    }

    function marks(v) {
      return "<b>" + esc(v) + " marks</b>";
    }

    var rows = parts.map(function (part) {
      var meta = [];
      if (part.count) meta.push(esc(part.count) + (Number(part.count) === 1 ? " question" : " questions"));
      if (part.marks) meta.push(marks(part.marks));
      var head = '<div class="paper-line"><span class="paper-kind">' + esc(part.label) + "</span>" +
        (meta.length ? '<span class="paper-meta">' + meta.join('<span class="dot">\u00b7</span>') + "</span>" : "") +
        "</div>";
      var note = part.note ? '<p class="paper-note">' + esc(part.note) + "</p>" : "";
      var items = (part.items || []).length
        ? '<ul class="paper-items">' + part.items.map(function (it) {
            var right = it.marks ? marks(it.marks) : (it.note ? esc(it.note) : "");
            return "<li><span>" + esc(it.label) + "</span>" +
              (right ? '<span class="paper-meta">' + right + "</span>" : "") + "</li>";
          }).join("") + "</ul>"
        : "";
      return '<div class="paper-row">' + head + note + items + "</div>";
    }).join("");

    var scopeHtml = "";
    if (scope) {
      function pills(list, out) {
        return '<span class="scope-pills">' + (list || []).map(function (n) {
          return '<span class="scope-pill' + (out ? " is-out" : "") + '">' + esc(n) + "</span>";
        }).join("") + "</span>";
      }
      scopeHtml = '<div class="paper-row paper-row--scope">' +
        '<div class="scope-line"><span class="scope-label">In the final</span>' + pills(scope.in, false) + "</div>" +
        ((scope.out || []).length
          ? '<div class="scope-line"><span class="scope-label">Not in the final</span>' + pills(scope.out, true) + "</div>"
          : "") +
        "</div>";
    }

    return '<section class="card paper">' +
      '<div class="card-title"><h2>Final exam</h2>' +
      (p.total ? '<span class="mini">' + esc(p.total) + " marks</span>" : "") +
      "</div>" +
      (rows ? '<div class="paper-rows">' + rows + "</div>" : "") +
      scopeHtml +
      (p.note ? '<p class="paper-foot">' + esc(p.note) + "</p>" : "") +
      "</section>";
  }

  function renderSubject(s) {
    var st = stats(s);
    var exam = s.exam || {};
    var when = hasExam(s)
      ? '<span class="pill pill--live pill--big pill--' + countdownState(exam.date) + '">' + esc(countdownText(exam.date)) + "</span>" +
        '<span class="when"><span class="nw">' + esc(formatDate(exam.date)) + "</span>" +
        (timeRange(s) ? ' <span class="sep">·</span> <span class="nw">' + esc(timeRange(s)) + "</span>" : "") +
        (exam.place ? ' <span class="sep">·</span> <span class="nw">' + esc(exam.place) + "</span>" : "") +
        "</span>"
      : '<span class="when is-empty">Final date not set yet</span>';

    var topicsHtml = (s.topics || []).length
      ? topicSets(s)
      : '<p class="empty">No topic list for this subject yet.</p>';

    var notesHtml = (s.notes || []).length
      ? '<div class="card notes"><div class="card-title"><h2>Before the final</h2></div><ul>' +
        s.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") +
        "</ul></div>"
      : "";

    var chips = orderedSubjects().map(function (x) {
      return '<a class="chip' + (x.id === s.id ? " is-current" : "") + '" href="' + href(x) + '"' +
        (x.id === s.id ? ' aria-current="page"' : "") + ">" + esc(x.short || x.en) + "</a>";
    }).join("");

    app.innerHTML =
      '<div class="bar">' +
      brandBlock("Finals plan", DATA.term || "") +
      '<div class="bar-actions">' +
      '<a class="back" href="plan.html">Plan</a>' +
      '<a class="back" href="index.html">' + BACK + "All subjects</a>" +
      "</div>" +
      "</div>" +
      '<section class="s-hero card rise">' +
      '<div class="s-hero-main">' +
      (s.code ? '<span class="s-code">' + esc(s.code) + "</span>" : "") +
      "<h1>" + esc(s.en) + "</h1>" +
      (s.instructor ? '<p class="teacher">' + esc(s.instructor) + "</p>" : "") +
      '<div class="exam-line">' + when + "</div>" +
      "</div>" +
      '<div class="s-hero-side">' + ring(st.pct, "of the syllabus", 146) + "</div>" +
      "</section>" +
      '<div class="cols">' +
      '<div class="col-main">' +
      paperCard(s) +
      '<div class="card">' +
      '<div class="card-title"><h2>What to study</h2><span class="mini" data-count>' +
      (st.total ? st.done + " of " + st.total + " done" : "Not set yet") +
      "</span></div>" +
      topicsHtml +
      "</div>" +
      notesHtml +
      "</div>" +
      '<div class="side">' + gradesCard(s) + "</div>" +
      "</div>" +
      '<div class="pager"><div class="sec-head"><h2>Other subjects</h2></div><div class="chips">' + chips + "</div></div>" +
      footer();
  }

  /* ---------- updates ---------- */

  function refreshSubject(s) {
    var st = stats(s);
    var card = app.querySelector(".card .mini[data-count]");
    if (card) card.textContent = st.total ? st.done + " of " + st.total + " done" : "Not set yet";
    var pct = app.querySelector("[data-ring-pct]");
    if (pct) pct.textContent = st.pct + "%";
    var fill = app.querySelector("[data-ring-fill]");
    if (fill) {
      var r = 52;
      var c = 2 * Math.PI * r;
      fill.style.strokeDashoffset = (c * (1 - st.pct / 100)).toFixed(1);
    }
  }

  app.addEventListener("change", function (event) {
    var input = event.target;
    if (!input || input.type !== "checkbox" || !input.dataset.subject) return;
    var list = doneList(input.dataset.subject);
    var index = list.indexOf(input.dataset.topic);
    if (input.checked && index === -1) list.push(input.dataset.topic);
    if (!input.checked && index !== -1) list.splice(index, 1);
    var unticked = readSet(UNTICKED_KEY);
    if (input.checked) delete unticked[input.dataset.topic];
    else unticked[input.dataset.topic] = true;
    writeSet(UNTICKED_KEY, unticked);
    touched = true;
    saveProgress();
    markTs(Date.now());
    pushSoon();
    var label = input.parentNode.querySelector(".topic-text");
    if (label) label.classList.toggle("is-done", input.checked);
    var subject = subjectById(input.dataset.subject);
    if (subject) refreshSubject(subject);
  });

  app.addEventListener("click", function (event) {
    var btn = event.target.closest ? event.target.closest("#reset") : null;
    if (!btn) return;
    if (btn.dataset.armed !== "1") {
      btn.dataset.armed = "1";
      btn.textContent = "Sure? Tap again";
      return;
    }
    /* A reset has to beat the seeds: every seeded topic is recorded as
       deliberately unticked, so it is not put back on the next render. */
    var cleared = readSet(UNTICKED_KEY);
    SUBJECTS.forEach(function (s) {
      (!s.seedDone ? [] : (Array.isArray(s.seedDone) ? s.seedDone : [s.seedDone])).forEach(function (seed) {
        if (!seed) return;
        var wanted = seed.sources || [];
        var named = seed.topics || [];
        (s.topics || []).forEach(function (t) {
          var key = t.k || t.t;
          var hit = (wanted.length && wanted.indexOf(t.source) !== -1) ||
                    (named.length && (named.indexOf(key) !== -1 || named.indexOf(t.t) !== -1));
          if (hit) cleared[key] = true;
        });
      });
    });
    writeSet(UNTICKED_KEY, cleared);
    progress = {};
    saveProgress();
    markTs(Date.now());
    render();
    updateSyncLine();
  });

  app.addEventListener("click", function (event) {
    var copy = event.target.closest ? event.target.closest("#copylink") : null;
    if (!copy) return;
    var link = window.location.href;
    function done() {
      copy.textContent = "link copied";
      setTimeout(function () { copy.textContent = "this link"; }, 1800);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done, done);
    } else {
      done();
    }
  });


  /* ---------- plan page ---------- */

  function planSubject(code) {
    var list = (window.PLAN && window.PLAN.subjects) || [];
    for (var i = 0; i < list.length; i++) if (list[i].code === code) return list[i];
    return { code: code, short: code, name: code };
  }

  function renderPlan() {
    var P = window.PLAN;
    var bar = '<div class="bar">' + brandBlock("Finals plan", DATA.term || "") +
      '<div class="bar-actions">' +
      '<a class="back" href="index.html">' + BACK + "All subjects</a>" +
      "</div></div>";

    if (!P || !(P.days || []).length) {
      app.innerHTML = bar + '<div class="card"><p class="empty">The study plan is not set yet.</p></div>';
      return;
    }

    var days = P.days || [];
    var iso = todayISO();
    var todayDay = null;
    var nextDay = null;
    days.forEach(function (d) {
      if (d.date === iso) todayDay = d;
      if (!nextDay && d.date > iso) nextDay = d;
    });

    var strip;
    if (todayDay) {
      strip = '<a class="today-strip is-today" href="#day-' + esc(todayDay.date) + '">' +
        '<span class="today-k">Today · ' + esc(todayDay.weekday_long) + " " + esc(todayDay.label) + "</span>" +
        '<span class="today-v">' + esc(todayDay.total_hours) + " h" +
        (todayDay.blocks && todayDay.blocks.length
          ? " · " + todayDay.blocks.map(function (b) { return esc(planSubject(b.subject).short); }).join(", ")
          : "") +
        "</span></a>";
    } else if (nextDay) {
      strip = '<a class="today-strip" href="#day-' + esc(nextDay.date) + '">' +
        '<span class="today-k">' + esc(nextDay.weekday_long) + " " + esc(nextDay.label) + "</span>" +
        '<span class="today-v">Day 1 · ' + esc(nextDay.total_hours) + " h</span></a>";
    } else {
      strip = '<div class="today-strip"><span class="today-k">Plan finished</span></div>';
    }

    var groupsHtml = (P.grouping || []).map(function (g) {
      return '<div class="group-row">' +
        '<div class="group-top"><span class="group-title">' +
        esc(String(g.title).replace(/\+\s+/g, "+\u00a0")) + "</span>" +
        '<span class="group-window">' + esc(g.window) + "</span></div>" +
        '<p class="group-reason">' + esc(g.reason) + "</p></div>";
    }).join("");

    var hoursHtml = (P.subjects || []).map(function (s) {
      return '<div class="hrow">' +
        '<div class="hrow-top"><span class="hrow-name">' + esc(s.short || s.name) +
        ' <em>' + esc(s.code) + "</em></span>" +
        '<span class="hrow-hours">' + esc(s.final_hours) + " h</span></div>" +
        '<div class="hrow-sub">' + esc(s.exam_weekday) + " " + esc(s.exam_day) + " · " +
        esc(s.exam_time) + " · " + esc(s.topics) + " topics</div>" +
        '<p class="hrow-pace">' + esc(s.pace) + "</p></div>";
    }).join("");

    var daysHtml = days.map(function (d) {
      var isToday = todayDay && d.date === todayDay.date;
      var cls = "day day--" + d.kind + (isToday ? " is-today" : "");
      var tag = "";
      if (d.kind === "exam") {
        tag = '<span class="tag tag--focus">Exam ' + esc(String(P.exam_time || "").replace("-", "\u2013")) + "</span>";
      } else if (d.kind === "light") {
        tag = '<span class="tag tag--read">Revision</span>';
      }
      var blocks = (d.blocks || []).map(function (b) {
        var sub = planSubject(b.subject);
        return '<li class="dblock">' +
          '<div class="dblock-top"><span class="dblock-sub">' + esc(sub.code) + " · " +
          esc(sub.short || sub.name) + "</span>" +
          '<span class="dblock-h">' + esc(b.hours) + " h</span></div>" +
          '<p class="dblock-what">' +
          esc(b.what) + "</p></li>";
      }).join("");

      return '<article class="' + cls + '" id="day-' + esc(d.date) + '">' +
        '<div class="day-head">' +
        '<div class="day-when"><b>' + esc(d.weekday_long) + "</b> <span>" + esc(d.label) + "</span>" +
        (isToday ? ' <span class="tag tag--today">Today</span>' : "") + "</div>" +
        '<div class="day-meta">' + tag + '<span class="day-hours">' + esc(d.total_hours) + " h</span></div>" +
        "</div>" +
        '<ul class="day-blocks">' + blocks + "</ul></article>";
    }).join("");

    var chips = orderedSubjects().map(function (x) {
      return '<a class="chip" href="' + href(x) + '">' + esc(x.short || x.en) + "</a>";
    }).join("");

    app.innerHTML =
      bar +
      '<section class="hero rise">' +
      '<span class="eyebrow"><i></i>Study plan</span>' +
      '<h1 class="display">Study <span class="grad">plan</span></h1>' +
      '<p class="lede">' + esc(P.day_count) + " days, " + esc(P.total_hours) + " hours, " +
      esc((P.subjects || []).length) + " exams. Every exam runs 4:30\u20136:30 PM.</p>" +
      "</section>" +
      strip +
      '<section class="card plan-stats">' +
      '<div class="stats">' +
      '<div class="stat"><span class="stat-value">' + esc(P.day_count) + '</span><span class="stat-label">days</span></div>' +
      '<div class="stat"><span class="stat-value">' + esc(P.total_hours) + '</span><span class="stat-label">hours</span></div>' +
      '<div class="stat"><span class="stat-value">' + esc((P.subjects || []).length) + '</span><span class="stat-label">exams</span></div>' +
      "</div>" +
      "</section>" +
      focusCard() +
      '<div class="card plan-card">' +
      '<div class="card-title"><h2>The three blocks</h2><span class="mini">how the days are grouped</span></div>' +
      groupsHtml +
      "</div>" +
      '<div class="card plan-card">' +
      '<div class="card-title"><h2>Hours and pace</h2><span class="mini">per subject</span></div>' +
      hoursHtml +
      "</div>" +
      '<section class="plan-days">' +
      '<div class="sec-head"><h2>Day by day</h2><span>' + esc(days.length) + " days</span></div>" +
      daysHtml +
      "</section>" +
      '<div class="pager"><div class="sec-head"><h2>Subjects</h2></div><div class="chips">' + chips + "</div></div>" +
      '<footer class="foot"><span>Plan built ' + esc(formatDate(P.built)) + " · exam times 4:30\u20136:30 PM</span></footer>";
  }

  /* ---------- boot ---------- */

  function render() {
    if (PAGE === "home") {
      renderHome();
      return;
    }
    if (PAGE === "plan") {
      renderPlan();
      return;
    }
    var subject = subjectById(PAGE);
    if (subject) {
      renderSubject(subject);
      return;
    }
    app.innerHTML = '<div class="card"><p class="empty">Subject not found.</p><p><a class="chip" href="index.html">All subjects</a></p></div>';
  }

  /* A page can outlive a deploy. If the code running here is older than the
     build the server reports, reload once with a cache-buster so a phone that
     kept an old page heals itself instead of showing stale ticks. */
  function healStaleBuild() {
    try {
      var tag = document.querySelector('script[src*="assets/app.js"]');
      if (!tag || !window.fetch) return;
      var m = /[?&]v=([0-9a-f]+)/.exec(tag.getAttribute("src") || "");
      if (!m) return;
      var mine = m[1];
      fetch("version.json?t=" + Date.now(), { cache: "no-store" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.build || j.build === mine) return;
          try {
            if (sessionStorage.getItem("sh.heal." + j.build)) return;
            sessionStorage.setItem("sh.heal." + j.build, "1");
          } catch (e) {}
          var u = location.pathname + location.search;
          location.replace(u + (u.indexOf("?") > -1 ? "&" : "?") + "b=" + encodeURIComponent(j.build));
        })
        .catch(function () {});
    } catch (e) {}
  }

  applySeeds();
  render();
  healStaleBuild();
  if (PAGE !== "plan") {
    startSync();
    updateSyncLine();
  }
})();
