/* AEC Prep — Interview Room: overview, 65-question bank and six self-scored mock boards. */
(function () {
  'use strict';

  var AEC = window.AEC;
  var icon = AEC.icon, esc = AEC.esc, inline = AEC.inline;

  var bankState = { cat: 'all', q: '' };
  var boardRun = null;
  var boardTimer = null;
  var QUESTION_SECONDS = 120;

  function IV() { return AEC.interviewData || {}; }
  function cats() { return IV().categories || []; }
  function catMap() { var m = {}; cats().forEach(function (c) { m[c.key] = c; }); return m; }
  function bank() { return IV().bank || []; }
  function sets() { return IV().mockSets || []; }
  function findSet(id) { return sets().filter(function (s) { return s.id === id; })[0] || null; }
  function findQ(id) { return bank().filter(function (q) { return q.id === id; })[0] || null; }

  function tabsHtml(active) {
    var tabs = [
      ['overview', 'Overview', '#/interview', 'compass'],
      ['bank', 'Question bank (' + bank().length + ')', '#/interview/bank', 'list'],
      ['sets', 'Mock boards (' + sets().length + ')', '#/interview/sets', 'mic']
    ];
    return '<nav class="tabs" aria-label="Interview Room sections">' + tabs.map(function (t) {
      return '<a class="tab' + (active === t[0] ? ' is-active' : '') + '" href="' + t[2] + '">' + icon(t[3], 15) + ' ' + esc(t[1]) + '</a>';
    }).join('') + '</nav>';
  }

  function scoreWord(n) {
    if (n >= 4) return 'Strong';
    if (n === 3) return 'Competent';
    if (n === 2) return 'Needs work';
    return 'Problem area';
  }

  function bandFor(pct) {
    if (pct >= 80) return { label: 'Strong board performance', note: 'Structured, accurate and calm — the standard a competitive board answer needs. Keep rehearsing aloud so it holds under pressure.' };
    if (pct >= 60) return { label: 'Competent — solid base', note: 'You answered most questions credibly. Target the weakest categories from the breakdown and retry those questions in a fresh board.' };
    if (pct >= 40) return { label: 'Needs work', note: 'You have the outlines but not yet the fluency. Go back to the bank, rehearse each approach aloud in your own words, then try another board.' };
    return { label: 'Problem area — rebuild the basics', note: 'Do not memorise scripts. Read the overview method, study one category at a time in the question bank, and start with two-minute spoken answers.' };
  }

  function attemptStats(setId) {
    var list = (AEC.state.interview.sets || []).filter(function (a) { return a.setId === setId; });
    if (!list.length) return null;
    var best = 0;
    list.forEach(function (a) { if (a.pct > best) best = a.pct; });
    return { count: list.length, best: best, last: list[0].pct };
  }

  /* ================================== OVERVIEW ================================== */

  function renderOverview(root) {
    AEC.setPage('Interview Room', 'Preparation that sounds like you');
    var IVD = IV(), O = IVD.overview || {};
    var readyCount = (AEC.state.interview.ready || []).length;
    var attempts = (AEC.state.interview.sets || []).length;
    var best = 0;
    (AEC.state.interview.sets || []).forEach(function (a) { if (a.pct > best) best = a.pct; });

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('interview', 15) + ' Interview Room</span>' +
      '<h2>Walk into the board calm, structured and honest</h2>' +
      '<p class="lead">' + esc(O.intro || '') + '</p></div>' +
      '<div class="row"><span class="chip chip-gold">' + icon('list', 13) + ' ' + bank().length + ' questions</span>' +
      '<span class="chip">' + icon('mic', 13) + ' ' + sets().length + ' mock boards</span>' +
      (attempts ? '<span class="chip chip-green">Best board ' + best + '%</span>' : '') + '</div></div>';

    html += tabsHtml('overview');

    html += '<div class="grid g2" style="grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);align-items:start">' +
      '<div class="card card-emerald"><span class="eyebrow on-dark">' + icon('shield', 14) + ' Official position</span>' +
      '<h3 style="font-family:var(--font-display);font-size:1.32rem;color:#fdf8ea;margin-top:7px">What ECP has actually said</h3>' +
      '<ul class="stack-sm" style="margin-top:12px;padding-left:1.15rem;list-style:disc">' + (O.official || []).map(function (o) {
        return '<li class="small" style="color:rgba(243,236,218,.92);line-height:1.62">' + esc(o) + '</li>';
      }).join('') + '</ul>' +
      '<div class="row mt-3"><a class="btn btn-gold btn-sm" href="#/interview/sets">' + icon('mic', 15) + ' Start a mock board</a>' +
      '<a class="btn btn-outline btn-sm" href="#/interview/bank">' + icon('list', 15) + ' Browse the question bank</a></div></div>' +

      '<div class="stack"><div class="callout callout-gold">' + icon('info', 20) + '<div><span class="callout-title">An honest warning</span>' + esc(O.boardNote || '') + '</div></div>' +
      '<div class="card card-pad-sm"><h3 class="card-title" style="font-size:1.02rem">' + icon('compass', 18) + ' Where you stand</h3>' +
      '<div class="grid g3 mt-2" style="gap:10px">' +
        '<div class="snap-item"><small>Questions ready</small><b>' + readyCount + ' / ' + bank().length + '</b><span class="xs muted">marked in the bank</span></div>' +
        '<div class="snap-item"><small>Boards completed</small><b>' + attempts + '</b><span class="xs muted">' + (best ? 'best ' + best + '%' : 'none yet') + '</span></div>' +
        '<div class="snap-item"><small>Next board</small><b>' + sets().length + ' sets</b><span class="xs muted">8 questions each</span></div>' +
      '</div>' +
      '<p class="xs muted mt-2">Mark a question “ready” once you can answer it aloud in 90–120 seconds without reading. Revisit anything left unmarked.</p></div></div>' +
    '</div>';

    /* STAR */
    if (O.star) {
      html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('layers', 22) + ' ' + esc(O.star.title || 'STAR + L framework') + '</h2>' +
        '<p class="section-sub">' + esc(O.star.note || '') + '</p></div></div>' +
        '<div class="star-steps">' + (O.star.steps || []).map(function (s) {
          return '<div class="star-step"><span class="star-letter">' + esc(s.letter) + '</span><b>' + esc(s.name) + '</b><span>' + esc(s.desc) + '</span></div>';
        }).join('') + '</div></section>';
    }

    /* Method + pitfalls */
    html += '<div class="grid g2" style="align-items:start">' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('lightbulb', 20) + ' Six habits that raise your score</h2>' +
      '<p class="card-sub">How to answer, not just what to say.</p></div></div><div class="stack-sm">' +
      (O.method || []).map(function (m, i) {
        return '<div class="row" style="align-items:flex-start;gap:12px;padding:6px 0"><span class="stage-num" style="width:30px;height:30px;font-size:.82rem">' + (i + 1) + '</span>' +
          '<div style="min-width:0;flex:1"><div class="strong small">' + esc(m.title) + '</div><p class="small muted" style="margin-top:2px;line-height:1.55">' + esc(m.text) + '</p></div></div>';
      }).join('') + '</div></div>' +
      '<div class="stack"><div class="trap-box"><h4>' + icon('alert', 17) + ' Pitfalls that sink candidates</h4><ul>' + (O.pitfalls || []).map(function (p) {
        return '<li>' + esc(p) + '</li>';
      }).join('') + '</ul></div>' +
      '<div class="card card-pad-sm"><h3 class="card-title" style="font-size:1.02rem">' + icon('quote', 18) + ' Questions you may ask the board</h3>' +
      '<ul class="stack-sm" style="margin-top:8px;padding-left:1.1rem;list-style:disc">' + (O.questionsForBoard || []).map(function (q) {
        return '<li class="small" style="line-height:1.55">' + esc(q) + '</li>';
      }).join('') + '</ul>' +
      '<p class="xs muted mt-2">Only ask if the board invites questions — and never ask about your chances or the result.</p></div></div>' +
    '</div>';

    /* Final week */
    html += '<div class="card card-gold"><div class="card-head"><div><h2 class="card-title">' + icon('calendar', 20) + ' The final week</h2>' +
      '<p class="card-sub">If you are called to the board, these five things matter more than another book.</p></div><span class="chip chip-gold">Checklist</span></div>' +
      '<div class="grid g2">' + (O.finalWeek || []).map(function (f) {
        return '<div class="row" style="align-items:flex-start;gap:9px"><span style="color:var(--emerald-600);margin-top:2px">' + icon('check', 15) + '</span><span class="small" style="color:#3d3212;line-height:1.55">' + esc(f) + '</span></div>';
      }).join('') + '</div>' +
      '<div class="row mt-3"><a class="btn btn-primary" href="#/interview/sets">' + icon('mic', 16) + ' Rehearse a full mock board</a>' +
      '<a class="btn btn-outline" href="#/learn/final">' + icon('zap', 16) + ' Final 48-hour revision</a></div></div>';

    root.innerHTML = html;
    root.onclick = null;
  }

  /* ================================== QUESTION BANK ================================== */

  function questionCardHtml(q, cm, state) {
    var cat = cm[q.cat] || { name: q.cat, icon: 'interview' };
    var ready = state.interview.ready.indexOf(q.id) !== -1;
    var st = state.interview.stats[q.id];
    var hay = (q.q + ' ' + (q.approach || []).join(' ') + ' ' + (q.avoid || '') + ' ' + cat.name).toLowerCase();
    return '<details class="card int-card" data-qid="' + q.id + '" data-cat="' + q.cat + '" data-search="' + esc(hay) + '">' +
      '<summary><span class="card-icon" style="width:38px;height:38px;border-radius:11px;background:var(--gold-100);color:var(--gold-700);border-color:rgba(169,126,42,.25)">' + icon(cat.icon, 18) + '</span>' +
      '<span class="int-q"><b>' + esc(q.q) + '</b><span class="int-meta">' +
        '<span class="chip">' + esc(cat.name) + '</span>' +
        '<span class="chip chip-green js-ready-chip"' + (ready ? '' : ' hidden') + '>' + icon('check', 12) + ' Ready</span>' +
        (st ? '<span class="chip chip-blue">Last ' + st.last + '/5 · best ' + st.best + '/5</span>' : '') +
      '</span></span><span class="caret">' + icon('chevron-down', 17) + '</span></summary>' +
      '<div class="int-body">' +
        '<div><span class="int-label">' + icon('lightbulb', 14) + ' How to answer</span>' +
        '<ol class="approach-list">' + (q.approach || []).map(function (a) { return '<li>' + esc(a) + '</li>'; }).join('') + '</ol></div>' +
        '<div class="avoid-box">' + icon('alert', 17) + '<div><strong>Avoid:</strong> ' + esc(q.avoid) + '</div></div>' +
        '<div class="int-actions">' +
          '<button class="btn ' + (ready ? 'btn-soft' : 'btn-outline') + ' btn-sm" type="button" data-ready="' + q.id + '">' + icon(ready ? 'check' : 'star', 14) + (ready ? ' Marked ready' : ' Mark as ready') + '</button>' +
          '<span class="xs muted">Practise aloud, then tick it off when you can answer in 90–120 seconds.</span>' +
        '</div>' +
      '</div></details>';
  }

  function renderBank(root, query) {
    AEC.setPage('Interview question bank', 'Interview Room · 65 questions');
    var IVD = IV(), cm = catMap(), all = bank();
    if (query && query.q) { bankState.cat = 'all'; bankState.q = ''; }
    if (query && query.cat && cm[query.cat]) { bankState.cat = query.cat; bankState.q = ''; }

    var readyCount = (AEC.state.interview.ready || []).length;
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('list', 15) + ' Interview Room · Question bank</span>' +
      '<h2>' + all.length + ' board-style questions, with model approaches</h2>' +
      '<p class="lead">Every question comes with a structure to follow and a pitfall to avoid. Answer aloud first, then open the approach to compare — reading answers silently builds recognition, not fluency.</p></div>' +
      '<div class="row"><span class="chip chip-gold">' + icon('check', 13) + ' ' + readyCount + ' marked ready</span>' +
      '<a class="btn btn-primary btn-sm" href="#/interview/sets">' + icon('mic', 15) + ' Mock boards</a></div></div>' +
      tabsHtml('bank');

    html += '<div class="card card-pad-sm"><div class="filter-row" style="margin-bottom:10px">' +
      '<button type="button" class="filter-chip' + (bankState.cat === 'all' ? ' is-active' : '') + '" data-cat="all">' + icon('layers', 14) + ' All <span class="count">' + all.length + '</span></button>' +
      cats().map(function (c) {
        var n = all.filter(function (q) { return q.cat === c.key; }).length;
        return '<button type="button" class="filter-chip' + (bankState.cat === c.key ? ' is-active' : '') + '" data-cat="' + c.key + '">' + icon(c.icon, 14) + ' ' + esc(c.name) + ' <span class="count">' + n + '</span></button>';
      }).join('') + '</div>' +
      '<div class="row nowrap" style="gap:8px"><span style="color:var(--gold-600)">' + icon('search', 18) + '</span>' +
      '<input class="input" id="bank-search" type="search" placeholder="Filter questions — e.g. delimitation, Article 63A, Balochistan, ethics…" value="' + esc(bankState.q) + '" aria-label="Search interview questions" style="border-color:var(--line)"></div>' +
      '<p class="xs muted mt-2" id="bank-count"></p></div>';

    html += '<div class="stack-sm" id="bank-list">' + all.map(function (q) {
      return questionCardHtml(q, cm, AEC.state);
    }).join('') + '</div>' +
    '<div class="card" id="bank-empty" hidden><div class="empty">' + icon('search', 26) + '<h3>No questions match that filter</h3><p>Try a shorter search, or clear the category filter.</p></div></div>';

    root.innerHTML = html;

    var searchEl = root.querySelector('#bank-search');
    var countEl = root.querySelector('#bank-count');
    var emptyEl = root.querySelector('#bank-empty');

    function applyFilter() {
      var tokens = bankState.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0, cards = root.querySelectorAll('.int-card');
      cards.forEach(function (c) {
        var okCat = bankState.cat === 'all' || c.dataset.cat === bankState.cat;
        var ok = okCat;
        if (ok && tokens.length) {
          var hay = c.dataset.search || '';
          ok = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        }
        c.hidden = !ok;
        if (ok) shown++;
      });
      if (countEl) countEl.textContent = 'Showing ' + shown + ' of ' + all.length + ' questions' + (bankState.cat !== 'all' ? ' in ' + (cm[bankState.cat] ? cm[bankState.cat].name : bankState.cat) : '') + (bankState.q ? ' matching “' + bankState.q + '”' : '') + '.';
      if (emptyEl) emptyEl.hidden = shown !== 0;
    }

    root.oninput = function (e) {
      if (e.target === searchEl) { bankState.q = searchEl.value; applyFilter(); }
    };
    root.onclick = function (e) {
      var fc = e.target.closest('.filter-chip[data-cat]');
      if (fc) { bankState.cat = fc.dataset.cat; renderBank(root, null); return; }
      var rb = e.target.closest('[data-ready]');
      if (rb) {
        var qid = rb.dataset.ready;
        var arr = AEC.state.interview.ready;
        var at = arr.indexOf(qid);
        var on = at === -1;
        if (on) arr.push(qid); else arr.splice(at, 1);
        AEC.save();
        rb.classList.toggle('btn-soft', on);
        rb.classList.toggle('btn-outline', !on);
        rb.innerHTML = icon(on ? 'check' : 'star', 14) + (on ? ' Marked ready' : ' Mark as ready');
        var card = rb.closest('.int-card');
        var chip = card ? card.querySelector('.js-ready-chip') : null;
        if (chip) chip.hidden = !on;
        return;
      }
    };

    applyFilter();
  }

  /* ================================== SET LIST ================================== */

  function renderSets(root) {
    AEC.setPage('Mock boards', 'Interview Room · six sets');
    var all = sets(), cm = catMap();
    var attempts = AEC.state.interview.sets || [];

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('mic', 15) + ' Interview Room · Mock boards</span>' +
      '<h2>Six mock boards. Answer aloud, score yourself honestly.</h2>' +
      '<p class="lead">Each board asks eight questions in sequence. You get two minutes per question, a notes pad, and a model approach to compare against after you reveal it. Score each answer from 0 to 5 — the total is out of 40.</p></div>' +
      '<div class="row"><a class="btn btn-outline btn-sm" href="#/interview/bank">' + icon('list', 15) + ' Question bank</a></div></div>' +
      tabsHtml('sets');

    html += '<div class="callout callout-gold">' + icon('lightbulb', 20) + '<div><span class="callout-title">How to rehearse properly</span>Stand up, speak your answer aloud for 90–120 seconds, and only then tap <strong>Reveal approach</strong>. If you just read the approach first, you are training recognition — the board tests recall under pressure.</div></div>';

    html += '<div class="grid g2">' + all.map(function (s) {
      var st = attemptStats(s.id);
      return '<div class="card set-card"><div class="row between" style="align-items:flex-start"><span class="card-icon gold">' + icon('mic', 20) + '</span>' +
        '<div class="row" style="gap:6px"><span class="chip">' + icon('list', 12) + ' ' + s.ids.length + ' questions</span><span class="chip chip-gold">~20 min</span></div></div>' +
        '<h3>' + esc(s.title) + '</h3>' +
        '<p class="strong small" style="color:var(--gold-700);font-weight:600">' + esc(s.focus) + '</p>' +
        '<p>' + esc(s.desc) + '</p>' +
        '<div class="set-meta">' + s.ids.map(function (qid) {
          var q = findQ(qid); if (!q) return '';
          var c = cm[q.cat];
          return '<span class="chip chip-plain" title="' + esc(c ? c.name : q.cat) + '">' + icon(c ? c.icon : 'interview', 12) + ' ' + esc(c ? c.name.split(' ')[0] : q.cat) + '</span>';
        }).join('') + '</div>' +
        (st ? '<div class="row between" style="padding-top:8px;border-top:1px dashed var(--line)"><span class="xs muted">' + st.count + ' attempt' + (st.count === 1 ? '' : 's') + ' · best <strong style="color:var(--emerald-700)">' + st.best + '%</strong> · last ' + st.last + '%</span></div>' : '') +
        '<button class="btn ' + (st ? 'btn-outline' : 'btn-primary') + ' btn-block" type="button" data-start-set="' + s.id + '">' + icon('play', 16) + (st ? ' Retake this board' : ' Start this board') + '</button></div>';
    }).join('') + '</div>';

    if (attempts.length) {
      html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('trophy', 22) + ' Your board attempts</h2>' +
        '<p class="section-sub">Self-scored rehearsals saved in this browser. Watch the trend, then push the weakest set again.</p></div></div>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Board</th><th class="num">Score</th><th class="num">Percent</th><th>Band</th><th class="num">Used</th></tr></thead><tbody>' +
        attempts.slice(0, 10).map(function (a) {
          return '<tr><td>' + AEC.fmtDate(a.at) + '</td><td>' + esc(a.title) + '</td><td class="num">' + a.score + ' / ' + a.max + '</td>' +
            '<td class="num"><strong>' + a.pct + '%</strong></td><td><span class="chip ' + (a.pct >= 60 ? 'badge-pass' : 'badge-fail') + '">' + esc(scoreWord(Math.round(a.pct / 20))) + ' band</span></td>' +
            '<td class="num">' + AEC.fmtClock(a.seconds || 0, true) + '</td></tr>';
        }).join('') + '</tbody></table></div></section>';
    }

    root.innerHTML = html;
    root.onclick = function (e) {
      var b = e.target.closest('[data-start-set]');
      if (b) startBoard(b.dataset.startSet);
    };
  }

  /* ================================== MOCK BOARD RUNNER ================================== */

  var SCORE_ORDER = [5, 4, 3, 2, 1, 0];

  function startBoard(setId) {
    var set = findSet(setId);
    if (!set) { AEC.toast('That mock board was not found.', 'error'); return; }
    clearInterval(boardTimer);
    boardRun = {
      set: set, idx: 0, scores: {}, revealed: {}, notes: {},
      startedAt: Date.now(), qEndsAt: Date.now() + QUESTION_SECONDS * 1000, done: false, attempt: null
    };
    AEC.go('#/interview/set/' + set.id);
  }
  AEC.startBoard = startBoard;

  function scoreRing(pct) {
    var C = 2 * Math.PI * 68;
    var off = C * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return '<div class="ring' + (pct < 60 ? ' is-fail' : '') + '" aria-hidden="true"><svg viewBox="0 0 164 164" width="164" height="164">' +
      '<circle class="ring-track" cx="82" cy="82" r="68" fill="none" stroke-width="12"/>' +
      '<circle class="ring-val" cx="82" cy="82" r="68" fill="none" stroke-width="12" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div class="ring-center"><b>' + pct + '%</b><span>Self-score</span></div></div>';
  }

  function renderBoardSummary(root, run) {
    var a = run.attempt;
    if (!a) {
      root.innerHTML = '<div class="card"><div class="empty">' + icon('mic', 28) + '<h3>No board result to show</h3><p>Start a mock board from the list.</p><a class="btn btn-primary" href="#/interview/sets">Mock boards</a></div></div>';
      return;
    }
    AEC.setPage('Board result', 'Interview Room · ' + run.set.title);
    root.oninput = null;
    var band = bandFor(a.pct), cm = catMap(), guide = IV().scoreGuide || [];
    var html = '<div class="quiz-wrap" style="max-width:940px">' +
      '<div class="row between"><a class="btn btn-ghost btn-sm" href="#/interview/sets">' + icon('arrow-left', 15) + ' All mock boards</a>' +
      '<span class="chip chip-gold">' + icon('mic', 12) + ' ' + esc(run.set.title) + '</span></div>' +
      '<div class="card result-hero">' + scoreRing(a.pct) +
      '<div><span class="eyebrow">' + icon('trophy', 15) + ' Mock board self-assessment</span>' +
      '<h2 class="result-title" style="margin-top:6px">' + esc(band.label) + '</h2>' +
      '<p class="result-sub">' + esc(band.note) + '</p>' +
      '<div class="result-stats"><span class="result-pill ' + (a.pct >= 60 ? 'badge-pass' : 'badge-fail') + '">' + icon('star', 14) + ' ' + a.score + ' / ' + a.max + ' points</span>' +
      '<span class="result-pill chip">' + icon('clock', 14) + ' ' + AEC.fmtClock(a.seconds || 0, true) + ' rehearsing</span>' +
      '<span class="result-pill chip">' + run.set.ids.length + ' board questions</span></div>' +
      '<div class="row mt-3"><button class="btn btn-primary" type="button" id="bs-retry">' + icon('refresh', 16) + ' Retake this board</button>' +
      '<a class="btn btn-outline" href="#/interview/sets">' + icon('mic', 16) + ' Another board</a>' +
      '<a class="btn btn-outline" href="#/interview/bank">' + icon('list', 16) + ' Question bank</a></div></div></div>' +

      '<div class="section-head" style="margin-top:4px"><div><h2 class="section-title" style="font-size:1.2rem">' + icon('list', 20) + ' Question-by-question review</h2>' +
      '<p class="section-sub">Your self-score sits beside the model approach. Anything scored 3 or below deserves a second spoken attempt today.</p></div></div>';

    html += run.set.ids.map(function (qid, i) {
      var q = findQ(qid); if (!q) return '';
      var cat = cm[q.cat] || { name: q.cat, icon: 'interview' };
      var sc = a.scores[i];
      return '<div class="card card-pad-sm"><div class="row between" style="align-items:flex-start;gap:12px">' +
        '<div style="min-width:0;flex:1"><div class="row" style="gap:7px;margin-bottom:5px"><span class="chip">' + icon(cat.icon, 12) + ' ' + esc(cat.name) + '</span><span class="chip chip-plain">Q' + (i + 1) + '</span></div>' +
        '<div class="strong" style="font-family:var(--font-display);font-size:1.02rem;line-height:1.4;color:var(--ink)">' + esc(q.q) + '</div></div>' +
        '<span class="chip ' + (sc >= 4 ? 'badge-pass' : sc >= 3 ? 'chip-gold' : 'badge-fail') + '">' + sc + '/5 · ' + scoreWord(sc) + '</span></div>' +
        '<ol class="approach-list" style="margin-top:10px">' + (q.approach || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
        '<div class="avoid-box" style="margin-top:10px">' + icon('alert', 16) + '<div><strong>Avoid:</strong> ' + esc(q.avoid) + '</div></div></div>';
    }).join('') + '</div>';

    root.innerHTML = html;
    root.onclick = function (e) {
      if (e.target.closest('#bs-retry')) startBoard(run.set.id);
    };
  }

  function renderSetRun(root, setId) {
    var set = findSet(setId);
    if (!set) {
      AEC.setPage('Mock board', 'Interview Room');
      root.innerHTML = '<div class="card"><div class="empty">' + icon('mic', 28) + '<h3>That mock board was not found</h3><p>Choose one of the six boards.</p><a class="btn btn-primary" href="#/interview/sets">Mock boards</a></div></div>';
      return;
    }
    if (!boardRun || boardRun.set.id !== set.id) {
      clearInterval(boardTimer);
      boardRun = {
        set: set, idx: 0, scores: {}, revealed: {}, notes: {},
        startedAt: Date.now(), qEndsAt: Date.now() + QUESTION_SECONDS * 1000, done: false, attempt: null
      };
    }
    var run = boardRun;
    if (run.done) { renderBoardSummary(root, run); return; }

    AEC.setPage(set.title, 'Interview Room · Mock board');
    var cm = catMap(), guide = IV().scoreGuide || [];

    function remaining() { return Math.max(0, (run.qEndsAt - Date.now()) / 1000); }

    function paintTimer() {
      var el = root.querySelector('#br-timer-val');
      if (!el) return;
      var rem = remaining();
      el.textContent = rem <= 0 ? 'Time up' : AEC.fmtClock(rem, false);
    }

    function paint() {
      var i = run.idx, total = run.set.ids.length, isLast = i === total - 1;
      var qid = run.set.ids[i], q = findQ(qid);
      if (!q) { root.innerHTML = '<div class="card"><div class="empty"><h3>Question missing</h3><p>This board references a question that is not in the bank.</p><a class="btn btn-primary" href="#/interview/sets">Mock boards</a></div></div>'; return; }
      var cat = cm[q.cat] || { name: q.cat, icon: 'interview' };
      var revealed = !!run.revealed[i];
      var sc = run.scores[i];
      var scoredCount = 0;
      run.set.ids.forEach(function (_, k) { if (run.scores[k] !== undefined) scoredCount++; });

      var scoreBtns = SCORE_ORDER.map(function (n) {
        return '<button class="score-choice' + (sc === n ? ' is-active' : '') + '" type="button" data-score="' + n + '" aria-pressed="' + (sc === n ? 'true' : 'false') + '"><b>' + n + '</b><span>' + scoreWord(n) + '</span></button>';
      }).join('');

      var revealHtml;
      if (!revealed) {
        revealHtml = '<div class="board-reveal"><button class="btn btn-primary" type="button" id="br-reveal">' + icon('lightbulb', 16) + ' Reveal approach — I have answered aloud</button>' +
          '<p class="xs muted" style="margin-top:8px">Finish your spoken answer first. Reveal, compare, then score yourself honestly from 0 to 5.</p></div>';
      } else {
        revealHtml = '<div class="board-reveal"><div class="card card-flat" style="background:#fbf8ef;border:1px solid var(--line);padding:16px 18px">' +
          '<span class="int-label">' + icon('lightbulb', 14) + ' Model approach</span>' +
          '<ol class="approach-list" style="margin-top:6px">' + (q.approach || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ol>' +
          '<div class="avoid-box" style="margin-top:12px">' + icon('alert', 17) + '<div><strong>Avoid:</strong> ' + esc(q.avoid) + '</div></div></div>' +
          '<div class="mt-3"><span class="int-label">' + icon('star', 14) + ' Score your spoken answer · 0 to 5</span>' +
          '<div class="score-scale">' + scoreBtns + '</div>' +
          '<p class="xs muted" style="margin-top:8px">' + (sc === undefined ? 'Be strict: score what you actually said, not what you meant.' : 'Scored <strong>' + sc + ' / 5</strong> — ' + esc(scoreWord(sc)) + '. You can change it until you finish the board.') + '</p></div></div>';
      }

      root.innerHTML = '<div class="quiz-wrap" style="max-width:940px">' +
        '<div class="row between"><a class="btn btn-ghost btn-sm" href="#/interview/sets" id="br-exit">' + icon('arrow-left', 15) + ' Leave board</a>' +
        '<span class="chip">' + icon('mic', 12) + ' ' + esc(run.set.title) + '</span></div>' +
        '<div class="quiz-top"><div class="quiz-progress"><div class="bar"><i style="width:' + Math.round(((i + 1) / total) * 100) + '%"></i></div>' +
          '<span class="quiz-count">Question ' + (i + 1) + ' of ' + total + '</span></div>' +
          '<span class="board-timer chip chip-gold" id="br-timer">' + icon('clock', 15) + ' <span id="br-timer-val">' + (remaining() <= 0 ? 'Time up' : AEC.fmtClock(remaining(), false)) + '</span></span></div>' +

        '<div class="card board-stage board-card">' +
          '<div class="q-meta"><span class="chip" style="border-color:var(--gold-500);color:var(--gold-800)"><span class="chip-dot"></span>' + esc(cat.name) + '</span>' +
          '<span class="chip chip-gold">Board question ' + (i + 1) + '</span><span class="chip" style="margin-left:auto">' + scoredCount + ' / ' + total + ' scored</span></div>' +
          '<div class="q-text">' + esc(q.q) + '</div>' +
          '<p class="small muted" style="margin-top:10px">Answer aloud as you would to the board — a clear opening, two or three signposted points, a grounded example and a short close. Aim for 90–120 seconds; the timer is a prompt, not a guillotine.</p>' +
          revealHtml +
          '<div class="board-notes"><label class="field-label" for="br-notes">Your notes (optional — not scored)</label>' +
          '<textarea class="textarea" id="br-notes" placeholder="Jot keywords, an example or a name to remember for this answer…">' + esc(run.notes[i] || '') + '</textarea></div>' +
        '</div>' +

        '<div class="quiz-actions">' +
          '<button class="btn btn-outline" type="button" id="br-prev"' + (i === 0 ? ' disabled' : '') + '>' + icon('arrow-left', 16) + ' Previous</button>' +
          '<div class="group">' +
            (isLast
              ? '<button class="btn btn-primary" type="button" id="br-finish">' + icon('flag', 16) + ' Finish board &amp; see result</button>'
              : '<button class="btn btn-primary" type="button" id="br-next">Next question ' + icon('arrow-right', 16) + '</button>') +
          '</div>' +
        '</div>' +
        '<details class="faq"><summary>' + icon('scale', 16) + ' How the 0–5 self-score works</summary><div class="faq-body">' +
          guide.map(function (g) { return '<p><strong>' + esc(g.band) + ' · ' + esc(g.label) + ':</strong> ' + esc(g.desc) + '</p>'; }).join('') +
          '<p class="muted">The total is out of ' + (total * 5) + ' (8 questions × 5). 60% is used here as the practice bar — the real board does not publish a marking scheme.</p></div></details>' +
      '</div>';
    }

    function submitBoard() {
      var max = run.set.ids.length * 5, total = 0, scores = [];
      run.set.ids.forEach(function (qid, k) {
        var s = run.scores[k] === undefined ? 0 : run.scores[k];
        scores.push(s); total += s;
        var st = AEC.state.interview.stats[qid] || (AEC.state.interview.stats[qid] = { attempts: 0, last: 0, best: 0 });
        st.attempts++; st.last = s; if (s > st.best) st.best = s;
      });
      var pct = Math.round((total / max) * 100);
      var attempt = {
        at: Date.now(), setId: run.set.id, title: run.set.title, score: total, max: max, pct: pct,
        scores: scores, seconds: Math.round((Date.now() - run.startedAt) / 1000)
      };
      AEC.state.interview.sets.unshift(attempt);
      AEC.state.interview.sets = AEC.state.interview.sets.slice(0, 40);
      run.done = true; run.attempt = attempt;
      clearInterval(boardTimer);
      AEC.markActivity(1, 'interview');
      AEC.save();
      AEC.toast('Board complete — ' + total + '/' + max + ' (' + pct + '%)', pct >= 60 ? 'success' : 'info');
      AEC.go('#/interview/set/' + run.set.id);
    }

    function finishBoard() {
      var unscored = run.set.ids.filter(function (_, k) { return run.scores[k] === undefined; }).length;
      if (unscored > 0) {
        AEC.confirm({
          title: 'Finish with unscored answers?',
          message: unscored + ' of ' + run.set.ids.length + ' questions have not been self-scored yet and will count as zero. Go back to score them, or finish now.',
          confirmLabel: 'Finish anyway', cancelLabel: 'Keep going',
          onConfirm: submitBoard
        });
      } else submitBoard();
    }

    function exitBoard() {
      AEC.confirm({
        title: 'Leave this mock board?',
        message: 'Your answers and self-scores for this attempt will be discarded. Nothing is saved until you finish the board.',
        confirmLabel: 'Leave board', danger: true,
        onConfirm: function () { clearInterval(boardTimer); boardRun = null; AEC.go('#/interview/sets'); }
      });
    }

    root.onclick = function (e) {
      var i = run.idx;
      if (e.target.closest('#br-exit')) { e.preventDefault(); exitBoard(); return; }
      if (e.target.closest('#br-reveal')) { run.revealed[i] = true; paint(); return; }
      var sb = e.target.closest('[data-score]');
      if (sb) { run.scores[i] = +sb.dataset.score; paint(); return; }
      if (e.target.closest('#br-prev')) { if (run.idx > 0) { run.idx--; run.qEndsAt = Date.now() + QUESTION_SECONDS * 1000; paint(); } return; }
      if (e.target.closest('#br-next')) { if (run.idx < run.set.ids.length - 1) { run.idx++; run.qEndsAt = Date.now() + QUESTION_SECONDS * 1000; paint(); } return; }
      if (e.target.closest('#br-finish')) { finishBoard(); return; }
    };
    root.oninput = function (e) { if (e.target.id === 'br-notes') run.notes[run.idx] = e.target.value; };

    paint();

    clearInterval(boardTimer);
    boardTimer = setInterval(function () {
      if (!document.getElementById('br-timer-val')) { clearInterval(boardTimer); return; }
      paintTimer();
    }, 500);
    AEC.onLeave(function () { clearInterval(boardTimer); });
  }

  /* ================================== ROUTES ================================== */

  AEC.views.interview = function (root, rest, query) {
    if (rest[0] === 'bank') return renderBank(root, query);
    if (rest[0] === 'sets') return renderSets(root);
    if (rest[0] === 'set') return renderSetRun(root, rest[1]);
    return renderOverview(root);
  };

}());
