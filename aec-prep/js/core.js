/* AEC Prep — core: helpers, data access, state/storage, chrome, router, search, modal. */
(function () {
  'use strict';

  var ICONS = window.AEC_ICONS || {};
  var AEC = window.AEC = window.AEC || {};
  AEC.views = AEC.views || {};

  /* ------------------------------ basic helpers ----------------------------- */

  var ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return ESC_MAP[c]; });
  }

  function icon(name, size, cls) {
    var body = ICONS[name] || ICONS.info || '';
    var s = size || 20;
    return '<svg class="ico' + (cls ? ' ' + cls : '') + '" width="' + s + '" height="' + s +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      body + '</svg>';
  }

  function hydrateIcons(root) {
    (root || document).querySelectorAll('[data-icon]').forEach(function (el) {
      var size = parseInt(el.dataset.size || '20', 10);
      el.innerHTML = icon(el.dataset.icon, size);
    });
  }

  function stripMd(text) {
    return String(text == null ? '' : text).replace(/\*\*/g, '').replace(/\*/g, '').replace(/`/g, '');
  }

  /* Inline markdown: **bold**, *italic*, `code` — input is escaped first. */
  function inline(text) {
    var s = esc(text);
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[\s(])\*([^*\n]+)\*(?=[\s).,;:!?]|$)/g, '$1<em>$2</em>');
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    return s;
  }

  function pad2(n) { return n < 10 ? '0' + n : '' + n; }
  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function dateKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function fmtClock(totalSec, forceHours) {
    var s = Math.max(0, Math.round(Number(totalSec) || 0));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    if (h > 0 || forceHours) return h + ':' + pad2(m) + ':' + pad2(sec);
    return pad2(m) + ':' + pad2(sec);
  }

  function fmtDate(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '—';
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  }

  function fmtDateTime(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '—';
    return d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear() + ', ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }

  function pct(n, d) {
    if (!d) return 0;
    return Math.round((n / d) * 100);
  }

  function plural(n, one, many) {
    return n + ' ' + (Math.abs(n) === 1 ? one : (many || one + 's'));
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function sample(arr, n) { return shuffle(arr).slice(0, n); }

  function unique(arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }

  function nl2br(text) { return esc(text).replace(/\n/g, '<br>'); }

  /* --------------------------- data handles & constants --------------------------- */

  var EXAM = window.AEC_EXAM || {};
  var NOTES = window.AEC_NOTES || {};
  var ESSAYS = window.AEC_ESSAYS || {};
  var INTERVIEW = window.AEC_INTERVIEW || {};

  var SYLLABUS = (EXAM.syllabus && EXAM.syllabus.subjects) || [];
  var SUBJECT_BY_KEY = {};
  SYLLABUS.forEach(function (s) { SUBJECT_BY_KEY[s.key] = s; });

  var SUBJECT_COLOR = {
    'english': '#2f6f7e',
    'islamiat': '#1e7a5a',
    'current-affairs': '#3c6690',
    'pakistan-affairs': '#2c7d52',
    'general-knowledge': '#8b6b24',
    'iq': '#6b5aa0',
    'constitution': '#9a5a34',
    'elections-act': '#b8892b'
  };

  var QUESTIONS = window.AEC_QUESTIONS || [];
  var Q_BY_ID = {};
  QUESTIONS.forEach(function (q) { Q_BY_ID[q.id] = q; });

  function subjectName(key) { return (SUBJECT_BY_KEY[key] && SUBJECT_BY_KEY[key].name) || key; }
  function subjectColor(key) { return SUBJECT_COLOR[key] || '#1b6a52'; }
  function questionsOf(subject) { return QUESTIONS.filter(function (q) { return q.subject === subject; }); }
  function topicsOf(subject) { return unique(questionsOf(subject).map(function (q) { return q.topic; })).sort(); }

  /* ---------------------------------- state --------------------------------- */

  var STORAGE_KEY = 'aecPrep.v1';

  function defaultState() {
    return {
      version: 1,
      seen: {},
      profile: { name: '', dailyGoal: 20 },
      qstats: {},
      bookmarks: [],
      mockHistory: [],
      lastMock: null,
      mockDraft: null,
      practiceHistory: [],
      essay: { draft: null, history: [], checklist: {} },
      interview: { stats: {}, sets: [], ready: [] },
      notesRead: {},
      activity: { days: {}, total: 0, sessions: {} }
    };
  }

  function isObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }

  function hydrate(raw) {
    var out = defaultState();
    if (!isObj(raw)) return out;
    if (isObj(raw.profile)) {
      if (typeof raw.profile.name === 'string') out.profile.name = raw.profile.name.slice(0, 80);
      var g = Number(raw.profile.dailyGoal);
      if (g >= 5 && g <= 200) out.profile.dailyGoal = Math.round(g);
    }
    if (isObj(raw.seen)) out.seen = raw.seen;
    if (isObj(raw.qstats)) out.qstats = raw.qstats;
    if (Array.isArray(raw.bookmarks)) out.bookmarks = raw.bookmarks.filter(function (id) { return Q_BY_ID[id]; });
    if (Array.isArray(raw.mockHistory)) out.mockHistory = raw.mockHistory.slice(0, 60);
    if (isObj(raw.lastMock)) out.lastMock = raw.lastMock;
    if (isObj(raw.mockDraft)) out.mockDraft = raw.mockDraft;
    if (Array.isArray(raw.practiceHistory)) out.practiceHistory = raw.practiceHistory.slice(0, 80);
    if (isObj(raw.essay)) {
      if (isObj(raw.essay.draft)) out.essay.draft = raw.essay.draft;
      if (Array.isArray(raw.essay.history)) out.essay.history = raw.essay.history.slice(0, 40);
      if (isObj(raw.essay.checklist)) out.essay.checklist = raw.essay.checklist;
    }
    if (isObj(raw.interview)) {
      if (isObj(raw.interview.stats)) out.interview.stats = raw.interview.stats;
      if (Array.isArray(raw.interview.sets)) out.interview.sets = raw.interview.sets.slice(0, 40);
      if (Array.isArray(raw.interview.ready)) out.interview.ready = raw.interview.ready;
    }
    if (isObj(raw.notesRead)) out.notesRead = raw.notesRead;
    if (isObj(raw.activity)) {
      if (isObj(raw.activity.days)) out.activity.days = raw.activity.days;
      if (isObj(raw.activity.sessions)) out.activity.sessions = raw.activity.sessions;
      out.activity.total = Number(raw.activity.total) || 0;
    }
    return out;
  }

  AEC.storageOk = true;
  AEC.state = defaultState();
  AEC.storageKey = STORAGE_KEY;

  function updateStorageBanner() {
    var el = document.getElementById('storage-banner');
    if (el) el.hidden = !!AEC.storageOk;
  }

  AEC.loadState = function () {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) AEC.state = hydrate(JSON.parse(raw));
      AEC.storageOk = true;
    } catch (e) {
      AEC.storageOk = false;
    }
    updateStorageBanner();
  };

  AEC.save = function () {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(AEC.state));
      if (!AEC.storageOk) { AEC.storageOk = true; updateStorageBanner(); }
      return true;
    } catch (e) {
      if (AEC.storageOk) { AEC.storageOk = false; updateStorageBanner(); }
      return false;
    }
  };

  AEC.resetAll = function () {
    AEC.state = defaultState();
    AEC.save();
  };

  AEC.exportJSON = function () {
    var payload = { app: 'AEC Prep', exportedAt: new Date().toISOString() };
    Object.keys(AEC.state).forEach(function (k) { payload[k] = AEC.state[k]; });
    return JSON.stringify(payload, null, 2);
  };

  AEC.exportDownload = function () {
    var text = AEC.exportJSON();
    var blob = new Blob([text], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = 'aec-prep-backup-' + dateKey(new Date()) + '.json';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2500);
  };

  AEC.importText = function (text) {
    var obj;
    try { obj = JSON.parse(String(text || '')); } catch (e) { return { ok: false, error: 'That is not valid JSON. Paste the full backup text or choose the exported .json file.' }; }
    if (!isObj(obj)) return { ok: false, error: 'The backup file does not contain an AEC Prep object.' };
    var known = ['qstats', 'essay', 'mockHistory', 'practiceHistory', 'activity', 'profile', 'notesRead', 'interview', 'bookmarks', 'lastMock'];
    var hits = known.filter(function (k) { return k in obj; }).length;
    if (hits < 3) return { ok: false, error: 'This does not look like an AEC Prep backup (expected fields are missing).' };
    AEC.state = hydrate(obj);
    AEC.save();
    return { ok: true };
  };

  /* --------------------------- activity & question stats --------------------------- */

  AEC.markActivity = function (n, type) {
    var st = AEC.state;
    var key = dateKey(new Date());
    n = n == null ? 1 : n;
    st.activity.days[key] = (st.activity.days[key] || 0) + n;
    st.activity.total = (st.activity.total || 0) + n;
    if (type) st.activity.sessions[type] = (st.activity.sessions[type] || 0) + 1;
    AEC.save();
  };

  AEC.todayCount = function () {
    return AEC.state.activity.days[dateKey(new Date())] || 0;
  };

  AEC.streak = function () {
    var days = AEC.state.activity.days || {};
    var d = new Date();
    if (!days[dateKey(d)]) d.setDate(d.getDate() - 1);
    var streak = 0, guard = 0;
    while (days[dateKey(d)] > 0 && guard < 3650) { streak++; d.setDate(d.getDate() - 1); guard++; }
    return streak;
  };

  AEC.recordAnswer = function (qid, pick) {
    var q = Q_BY_ID[qid];
    if (!q) return false;
    var st = AEC.state.qstats[qid] || (AEC.state.qstats[qid] = { seen: 0, correct: 0, wrong: 0, last: null, lastAt: null, lastPick: null });
    var ok = pick === q.a;
    st.seen++;
    if (ok) st.correct++; else st.wrong++;
    st.last = ok ? 'correct' : 'wrong';
    st.lastAt = Date.now();
    st.lastPick = pick;
    return ok;
  };

  AEC.removeQStat = function (qid) {
    delete AEC.state.qstats[qid];
    AEC.save();
  };

  AEC.isBookmarked = function (qid) { return AEC.state.bookmarks.indexOf(qid) !== -1; };

  AEC.toggleBookmark = function (qid) {
    var b = AEC.state.bookmarks, i = b.indexOf(qid);
    if (i === -1) b.push(qid); else b.splice(i, 1);
    AEC.save();
    return i === -1;
  };

  AEC.mistakeIds = function () {
    var st = AEC.state.qstats;
    return Object.keys(st).filter(function (id) { return Q_BY_ID[id] && st[id].wrong > 0 && st[id].last === 'wrong'; });
  };

  AEC.resolvedIds = function () {
    var st = AEC.state.qstats;
    return Object.keys(st).filter(function (id) { return Q_BY_ID[id] && st[id].wrong > 0 && st[id].last === 'correct'; });
  };

  AEC.unseenIds = function (subject) {
    return QUESTIONS.filter(function (q) { return (!subject || q.subject === subject) && !AEC.state.qstats[q.id]; }).map(function (q) { return q.id; });
  };

  /* ------------------------------ toasts & modals ------------------------------ */

  function toast(msg, kind) {
    var root = document.getElementById('toasts');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast' + (kind ? ' toast-' + kind : '');
    el.innerHTML = icon(kind === 'error' ? 'alert' : kind === 'success' ? 'check' : 'info', 18) + '<span>' + esc(msg) + '</span>';
    root.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('is-in'); });
    setTimeout(function () {
      el.classList.remove('is-in');
      setTimeout(function () { el.remove(); }, 280);
    }, 3200);
  }

  var modalState = null;

  function openModal(opts) {
    opts = opts || {};
    closeModal(true);
    var root = document.getElementById('modal-root');
    if (!root) return null;
    var layer = document.createElement('div');
    layer.className = 'modal-layer';
    var cardCls = 'modal-card' + (opts.size ? ' modal-' + opts.size : '');
    var head = opts.raw ? '' :
      '<div class="modal-head"><h2 class="modal-title">' + (opts.titleHtml || esc(opts.title || '')) + '</h2>' +
      '<button class="btn btn-ghost btn-icon btn-sm" type="button" data-close-modal aria-label="Close dialog">' + icon('close', 18) + '</button></div>';
    var body = '<div class="' + (opts.raw ? 'modal-raw' : 'modal-body') + '">' + (opts.html || '') + '</div>';
    var foot = opts.footer ? '<div class="modal-foot">' + opts.footer + '</div>' : '';
    layer.innerHTML = '<div class="modal-backdrop" data-close-modal></div><div class="' + cardCls + '" role="dialog" aria-modal="true" aria-label="' + esc(opts.title || 'Dialog') + '">' + head + body + foot + '</div>';
    layer.addEventListener('click', function (e) {
      if (e.target.closest && e.target.closest('[data-close-modal]')) closeModal();
    });
    root.appendChild(layer);
    document.body.classList.add('modal-open');
    modalState = { layer: layer, opts: opts };
    if (opts.onMount) {
      try { opts.onMount(layer); } catch (err) { console.error(err); }
    }
    if (!opts.noAutoFocus) {
      var target = layer.querySelector('[data-autofocus]') || layer.querySelector('input:not([type=hidden]):not([type=checkbox]):not([type=radio]), textarea, select');
      if (!target) target = layer.querySelector('.modal-foot .btn-primary, .modal-foot .btn-danger, .modal-foot .btn');
      if (target) setTimeout(function () { try { target.focus(); } catch (e) {} }, 30);
    }
    return layer;
  }

  function closeModal(silent) {
    var root = document.getElementById('modal-root');
    var prev = modalState;
    modalState = null;
    if (root) root.innerHTML = '';
    document.body.classList.remove('modal-open');
    if (prev && !silent && prev.opts && prev.opts.onClose) {
      try { prev.opts.onClose(); } catch (e) {}
    }
  }

  function confirmDialog(opts) {
    opts = opts || {};
    openModal({
      title: opts.title || 'Please confirm',
      size: 'sm',
      html: '<div class="stack">' + (opts.html || '<p>' + esc(opts.message || '') + '</p>') + '</div>',
      footer: '<button class="btn btn-outline" type="button" data-close-modal>' + esc(opts.cancelLabel || 'Cancel') + '</button>' +
        '<button class="btn ' + (opts.danger ? 'btn-danger' : 'btn-primary') + '" type="button" data-confirm-ok>' + esc(opts.confirmLabel || 'Confirm') + '</button>',
      noAutoFocus: true,
      onMount: function (layer) {
        var ok = layer.querySelector('[data-confirm-ok]');
        var cancel = layer.querySelector('.modal-foot .btn-outline');
        if (cancel) setTimeout(function () { try { cancel.focus(); } catch (e) {} }, 30);
        if (ok) ok.addEventListener('click', function () {
          closeModal(true);
          if (opts.onConfirm) opts.onConfirm();
        });
      }
    });
  }

  /* --------------------------------- sidebar --------------------------------- */

  function openSidebar() {
    document.body.classList.add('nav-open');
    var s = document.getElementById('scrim');
    if (s) { s.hidden = false; requestAnimationFrame(function () { s.classList.add('is-open'); }); }
    var b = document.getElementById('menu-btn');
    if (b) b.setAttribute('aria-expanded', 'true');
  }

  function closeSidebar() {
    if (!document.body.classList.contains('nav-open')) return;
    document.body.classList.remove('nav-open');
    var s = document.getElementById('scrim');
    if (s) { s.classList.remove('is-open'); setTimeout(function () { if (!document.body.classList.contains('nav-open')) s.hidden = true; }, 220); }
    var b = document.getElementById('menu-btn');
    if (b) b.setAttribute('aria-expanded', 'false');
  }

  /* ---------------------------------- router --------------------------------- */

  var cleanups = [];
  AEC.onLeave = function (fn) { if (typeof fn === 'function') cleanups.push(fn); };

  function runCleanups() {
    var list = cleanups;
    cleanups = [];
    list.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
  }

  function parseHash() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var qi = raw.indexOf('?');
    var path = qi === -1 ? raw : raw.slice(0, qi);
    var qs = qi === -1 ? '' : raw.slice(qi + 1);
    var segs = path.split('/').filter(Boolean).map(function (s) {
      try { return decodeURIComponent(s); } catch (e) { return s; }
    });
    var query = {};
    if (qs) {
      qs.split('&').forEach(function (pair) {
        if (!pair) return;
        var i = pair.indexOf('=');
        var k = i === -1 ? pair : pair.slice(0, i);
        var v = i === -1 ? '' : pair.slice(i + 1);
        try { query[decodeURIComponent(k)] = decodeURIComponent(v.replace(/\+/g, ' ')); } catch (e) { /* ignore */ }
      });
    }
    return { segs: segs, query: query };
  }

  AEC.parseHash = parseHash;

  function renderRoute() {
    var parsed = parseHash();
    var segs = parsed.segs, query = parsed.query;

    runCleanups();
    closeModal(true);
    closeSidebar();

    var top = segs[0] || 'dashboard';
    if (!AEC.views[top]) { top = 'dashboard'; segs = []; }

    if (!AEC.state.seen[top]) { AEC.state.seen[top] = 1; AEC.save(); }

    AEC.setActiveNav(top);
    var root = document.getElementById('view');
    root.onclick = null; root.onchange = null; root.oninput = null;
    try {
      AEC.views[top](root, segs.slice(1), query);
    } catch (err) {
      console.error(err);
      root.innerHTML = '<div class="card"><div class="card-title">' + icon('alert', 22) + ' This page could not be rendered</div>' +
        '<p class="mt-2 muted">Something went wrong while drawing this view. Your saved progress is safe.</p>' +
        '<div class="mt-3"><a class="btn btn-primary" href="#/dashboard">Back to dashboard</a></div></div>';
    }
    AEC.updateChrome();
    window.scrollTo(0, 0);
    if (query.s) {
      setTimeout(function () {
        var el = document.getElementById('sec-' + query.s);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
    if (top === 'interview' && query.q) {
      setTimeout(function () { openInterviewQuestion(query.q); }, 140);
    }
  }

  AEC.startRouter = function () {
    window.addEventListener('hashchange', renderRoute);
    renderRoute();
  };

  AEC.go = function (hash) {
    if (location.hash === hash) renderRoute();
    else location.hash = hash;
  };

  AEC.setPage = function (title, crumb) {
    var t = document.getElementById('page-title');
    var c = document.getElementById('page-crumb');
    if (t) t.textContent = title;
    if (c) c.textContent = crumb || 'Study studio';
    document.title = title + ' · AEC Prep';
  };

  AEC.setActiveNav = function (route) {
    document.querySelectorAll('.nav-link').forEach(function (a) {
      var on = a.dataset.route === route;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  };

  AEC.updateChrome = function () {
    var n = AEC.streak();
    var el = document.getElementById('streak-label');
    if (el) el.textContent = n + '-day streak';
    var chip = document.getElementById('streak-chip');
    if (chip) chip.title = 'Consecutive days with study activity. Today: ' + AEC.todayCount() + ' question(s)/task(s).';
  };

  /* ----------------------------------- search ---------------------------------- */

  var searchIndex = null;

  var SEARCH_PAGES = [
    { label: 'Dashboard', sub: 'Your study overview', href: '#/dashboard', icon: 'dashboard', text: 'home overview stats today plan' },
    { label: 'Exam Brief — 2026 vacancy, eligibility & syllabus', sub: 'Official facts, selection process, sources', href: '#/brief', icon: 'brief', text: 'eligibility qualification age domicile balochistan posts syllabus selection process public notice sources pdf advertisement apply' },
    { label: 'Learn — high-yield notes', sub: 'Eight subjects, tracker, final revision', href: '#/learn', icon: 'book', text: 'notes revision study subjects' },
    { label: 'Current affairs tracker — Jan to Dec 2026', sub: 'Dated, verified running record', href: '#/learn/tracker', icon: 'globe', text: 'current affairs tracker 2026 events timeline' },
    { label: 'Final 48-hour revision sheet', sub: 'Last-minute facts by subject', href: '#/learn/final', icon: 'zap', text: 'final revision last minute sheet' },
    { label: 'MCQ Practice', sub: 'Subject, topic, mistakes, bookmarks', href: '#/practice', icon: 'target', text: 'practice quiz mcq questions' },
    { label: 'Mock Exam', sub: 'Full 100-question mock and subject mocks', href: '#/mock', icon: 'mock', text: 'mock test exam timer 100 marks' },
    { label: 'Essay Lab — guide, topics, models & simulator', sub: '1500 words, 2 hours, 50% qualifying', href: '#/essay', icon: 'essay', text: 'essay writing english topics model essay simulator rubric' },
    { label: 'Essay writing simulator', sub: 'Timed draft with autosave and word count', href: '#/essay/write', icon: 'essay', text: 'essay write draft simulator timer' },
    { label: 'Interview Room', sub: '65 questions, mock board, STAR method', href: '#/interview', icon: 'interview', text: 'interview preparation questions mock board star' },
    { label: 'Progress & Data', sub: 'Mastery, mistake bank, bookmarks, backup', href: '#/progress', icon: 'progress', text: 'progress export import backup reset mistakes bookmarks stats' }
  ];

  function buildSearchIndex() {
    var idx = [];
    SEARCH_PAGES.forEach(function (p) {
      idx.push({ group: 'Pages', icon: p.icon, label: p.label, sub: p.sub, text: p.label + ' ' + p.sub + ' ' + p.text, href: p.href });
    });

    Object.keys(NOTES.subjects || {}).forEach(function (key) {
      var subj = NOTES.subjects[key];
      (subj.sections || []).forEach(function (sec, i) {
        var plain = (sec.p || []).map(stripMd).join(' ');
        idx.push({
          group: 'Notes', icon: 'book',
          label: subjectName(key) + ' — ' + sec.h,
          sub: plain.slice(0, 150) + (plain.length > 150 ? '…' : ''),
          text: (subjectName(key) + ' ' + sec.h + ' ' + plain).toLowerCase(),
          hayLabel: (subjectName(key) + ' — ' + sec.h).toLowerCase(),
          href: '#/learn/' + key + '?s=' + i
        });
      });
    });

    QUESTIONS.forEach(function (q) {
      idx.push({
        group: 'MCQs', icon: 'target',
        label: q.q,
        sub: subjectName(q.subject) + ' · ' + q.topic + (q.highYield ? ' · High-yield' : '') + (q.curated ? ' · Curated practice' : ''),
        text: (q.q + ' ' + q.o.join(' ') + ' ' + q.e + ' ' + q.ref + ' ' + subjectName(q.subject) + ' ' + q.topic + (q.highYield ? ' high-yield high yield' : '') + (q.curated ? ' curated practice' : '')).toLowerCase(),
        hayLabel: q.q.toLowerCase(),
        href: '#/practice/q/' + q.id
      });
    });

    (ESSAYS.topics || []).forEach(function (t) {
      idx.push({
        group: 'Essay topics', icon: 'essay',
        label: t.prompt,
        sub: t.category + ' — outline, evidence, pitfalls',
        text: (t.title + ' ' + t.prompt + ' ' + t.category + ' ' + t.thesis + ' ' + (t.keywords || []).join(' ') + ' ' + (t.evidence || []).join(' ') + ' ' + (t.outline || []).map(function (o) { return o.h + ' ' + o.pts.join(' '); }).join(' ')).toLowerCase(),
        hayLabel: t.prompt.toLowerCase(),
        href: '#/essay/topic/' + t.id
      });
    });

    (ESSAYS.modelEssays || []).forEach(function (m) {
      idx.push({
        group: 'Model essays', icon: 'essay',
        label: m.title,
        sub: 'Model essay · ' + m.category,
        text: (m.title + ' ' + m.category + ' ' + m.note + ' ' + (m.paragraphs || []).map(function (p) { return p.h + ' ' + p.text; }).join(' ')).toLowerCase(),
        hayLabel: m.title.toLowerCase(),
        href: '#/essay/model/' + m.id
      });
    });

    var catName = {};
    (INTERVIEW.categories || []).forEach(function (c) { catName[c.key] = c.name; });
    (INTERVIEW.bank || []).forEach(function (x) {
      idx.push({
        group: 'Interview', icon: 'interview',
        label: x.q,
        sub: 'Interview · ' + (catName[x.cat] || x.cat),
        text: (x.q + ' ' + (x.approach || []).join(' ') + ' ' + (x.avoid || '') + ' ' + (catName[x.cat] || '')).toLowerCase(),
        hayLabel: x.q.toLowerCase(),
        href: '#/interview/bank?q=' + x.id
      });
    });

    return idx;
  }

  function ensureSearchIndex() { if (!searchIndex) searchIndex = buildSearchIndex(); return searchIndex; }

  function searchItems(query) {
    var idx = ensureSearchIndex();
    var q = String(query || '').trim().toLowerCase();
    if (!q) {
      // Popular shortcuts before typing
      var starters = ['#/brief', '#/mock', '#/practice', '#/learn/final', '#/essay/write', '#/interview/bank', '#/learn/tracker'];
      var picked = [];
      starters.forEach(function (href) { var hit = idx.filter(function (it) { return it.href === href && it.group === 'Pages'; })[0]; if (hit) picked.push(hit); });
      return picked;
    }
    var tokens = q.split(/\s+/).filter(Boolean);
    var hits = [];
    idx.forEach(function (it) {
      var hay = it.text || (it.label + ' ' + it.sub).toLowerCase();
      for (var i = 0; i < tokens.length; i++) { if (hay.indexOf(tokens[i]) === -1) return; }
      var hl = it.hayLabel || it.label.toLowerCase();
      var score = hl === q ? 0 : hl.indexOf(q) === 0 ? 1 : hl.indexOf(q) !== -1 ? 2 : 3;
      if (tokens.length > 1 && tokens.every(function (t) { return hl.indexOf(t) !== -1; })) score -= 0.5;
      hits.push({ it: it, score: score });
    });
    hits.sort(function (a, b) { return a.score - b.score; });
    return hits.slice(0, 36).map(function (h) { return h.it; });
  }

  function highlight(text, query) {
    var safe = esc(text);
    var q = String(query || '').trim();
    if (!q) return safe;
    var tokens = unique(q.split(/\s+/).filter(function (t) { return t.length > 1; })).sort(function (a, b) { return b.length - a.length; });
    if (!tokens.length) return safe;
    var re = new RegExp('(' + tokens.map(function (t) { return t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }).join('|') + ')', 'ig');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function openSearch() {
    var selected = 0;
    var current = [];

    function render(query) {
      var resEl = document.getElementById('search-results');
      if (!resEl) return;
      current = searchItems(query);
      if (!current.length) {
        resEl.innerHTML = '<div class="search-empty">' + icon('search', 26) + '<p class="mt-2">No matches for “' + esc(query) + '”. Try a shorter phrase, an Article or section number, a name or a subject.</p></div>';
        return;
      }
      if (selected >= current.length) selected = 0;
      var html = '', lastGroup = '';
      current.forEach(function (it, i) {
        if (it.group !== lastGroup) { html += '<div class="search-group-label">' + esc(it.group) + '</div>'; lastGroup = it.group; }
        html += '<a class="search-item' + (i === selected ? ' is-sel' : '') + '" data-idx="' + i + '" href="' + esc(it.href) + '" role="option">' +
          '<span class="s-ico">' + icon(it.icon, 16) + '</span><span style="min-width:0"><b>' + highlight(it.label, query) + '</b><small>' + esc(it.sub) + '</small></span></a>';
      });
      resEl.innerHTML = html;
    }

    function choose(i) {
      var it = current[i];
      if (!it) return;
      closeModal(true);
      AEC.go(it.href);
    }

    var html =
      '<div class="search-field">' + icon('search', 20) +
      '<input id="search-input" type="search" placeholder="Search notes, MCQs, essay topics, interview questions…" autocomplete="off" spellcheck="false" aria-label="Search the study studio" aria-controls="search-results" data-autofocus>' +
      '<button class="btn btn-ghost btn-icon btn-sm" type="button" data-close-modal aria-label="Close search">' + icon('close', 16) + '</button></div>' +
      '<div class="search-results" id="search-results" role="listbox" aria-label="Search results"></div>' +
      '<div class="search-foot"><span><kbd>↑</kbd> <kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span><span class="spacer"></span><span>' + ensureSearchIndex().length + ' items indexed</span></div>';

    openModal({
      title: 'Search', raw: true, size: 'search', html: html,
      onMount: function (layer) {
        var input = layer.querySelector('#search-input');
        var results = layer.querySelector('#search-results');
        render('');
        input.addEventListener('input', function () { selected = 0; render(input.value); });
        input.addEventListener('keydown', function (e) {
          if (e.key === 'ArrowDown') { e.preventDefault(); if (!current.length) return; selected = (selected + 1) % current.length; render(input.value); scrollSel(); }
          else if (e.key === 'ArrowUp') { e.preventDefault(); if (!current.length) return; selected = (selected - 1 + current.length) % current.length; render(input.value); scrollSel(); }
          else if (e.key === 'Enter') { e.preventDefault(); choose(selected); }
        });
        function scrollSel() {
          var el = results.querySelector('.search-item.is-sel');
          if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
        }
        results.addEventListener('click', function (e) {
          var a = e.target.closest ? e.target.closest('.search-item') : null;
          if (!a) return;
          e.preventDefault();
          choose(parseInt(a.dataset.idx, 10));
        });
        results.addEventListener('mousemove', function (e) {
          var a = e.target.closest ? e.target.closest('.search-item') : null;
          if (!a) return;
          var i = parseInt(a.dataset.idx, 10);
          if (i !== selected) { selected = i; layer.querySelectorAll('.search-item').forEach(function (n, k) { n.classList.toggle('is-sel', k === selected); }); }
        });
      }
    });
  }

  /* --------------------------- interview question opener --------------------------- */

  function openInterviewQuestion(qid) {
    var el = document.querySelector('details[data-qid="' + qid + '"]');
    if (!el) return;
    el.open = true;
    setTimeout(function () { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 80);
  }

  /* ---------------------------------- exports --------------------------------- */

  AEC.esc = esc;
  AEC.icon = icon;
  AEC.hydrateIcons = hydrateIcons;
  AEC.stripMd = stripMd;
  AEC.inline = inline;
  AEC.pad2 = pad2;
  AEC.dateKey = dateKey;
  AEC.fmtClock = fmtClock;
  AEC.fmtDate = fmtDate;
  AEC.fmtDateTime = fmtDateTime;
  AEC.pct = pct;
  AEC.plural = plural;
  AEC.shuffle = shuffle;
  AEC.sample = sample;
  AEC.unique = unique;
  AEC.nl2br = nl2br;

  AEC.exam = EXAM;
  AEC.notes = NOTES;
  AEC.essays = ESSAYS;
  AEC.interviewData = INTERVIEW;
  AEC.subjects = SYLLABUS;
  AEC.subjectByKey = SUBJECT_BY_KEY;
  AEC.subjectColor = subjectColor;
  AEC.subjectName = subjectName;
  AEC.questions = QUESTIONS;
  AEC.qById = Q_BY_ID;
  AEC.questionsOf = questionsOf;
  AEC.topicsOf = topicsOf;
  AEC.blueprint = EXAM.practiceBlueprint || { mockTotal: 100, mockQuestions: {}, mockMinutes: 100, passPercent: 60 };

  AEC.toast = toast;
  AEC.openModal = openModal;
  AEC.closeModal = closeModal;
  AEC.confirm = confirmDialog;
  AEC.isModalOpen = function () { return !!modalState; };
  AEC.openSidebar = openSidebar;
  AEC.closeSidebar = closeSidebar;
  AEC.openSearch = openSearch;
  AEC.openInterviewQuestion = openInterviewQuestion;

  AEC.bindChrome = function () {
    hydrateIcons(document);
    var menu = document.getElementById('menu-btn');
    var scrim = document.getElementById('scrim');
    var search = document.getElementById('search-btn');
    if (menu) menu.addEventListener('click', openSidebar);
    if (scrim) scrim.addEventListener('click', closeSidebar);
    if (search) search.addEventListener('click', function () { AEC.openSearch(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) closeSidebar(); });
    document.addEventListener('keydown', function (e) {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === 'k' || e.key === 'K')) {
        e.preventDefault();
        AEC.openSearch();
        return;
      }
      if (e.key === 'Escape') {
        if (modalState) { closeModal(); }
        else if (document.body.classList.contains('nav-open')) closeSidebar();
      }
    });
  };
})();
