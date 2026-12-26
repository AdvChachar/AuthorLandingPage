/* AEC Prep — practice setup, practice runner, question spotlight, mock exam engine and results. */
(function () {
  'use strict';

  var AEC = window.AEC;
  var icon = AEC.icon, esc = AEC.esc;
  var LETTERS = ['A', 'B', 'C', 'D'];

  var practiceRun = null;
  var setupPrefs = { scope: 'mixed', subject: 'any', topic: 'any', difficulty: 'any', type: 'any', count: 20 };

  function diffLabel(d) { return d === 1 ? 'Easy' : d === 2 ? 'Moderate' : 'Tricky'; }
  function diffClass(d) { return d === 1 ? 'chip-green' : d === 2 ? 'chip-gold' : 'chip-red'; }
  function typeLabel(t) { return t === 'practice' ? 'Practice-style' : 'Recall'; }
  function curatedChip(q) {
    if (!q.curated) return '';
    return '<span class="chip" title="Curated statutory/recall practice question — not official, leaked, recalled or actual exam content">' + icon('info', 12) + ' Curated practice</span>';
  }

  function qMetaChips(q) {
    var col = AEC.subjectColor(q.subject);
    return '<span class="chip" style="border-color:' + col + '66;color:' + col + '"><span class="chip-dot"></span>' + esc(AEC.subjectName(q.subject)) + '</span>' +
      '<span class="chip">' + esc(q.topic) + '</span>' +
      '<span class="chip ' + diffClass(q.difficulty) + '">' + diffLabel(q.difficulty) + '</span>' +
      (q.highYield ? '<span class="chip chip-gold" title="Curated high-yield question (practice set, not actual exam content)">' + icon('star', 12) + ' High-yield</span>' : '') +
      curatedChip(q) +
      (q.type === 'practice' ? '<span class="chip chip-blue">Practice-style</span>' : '');
  }

  function emptyCard(title, text, href, cta, iconName) {
    return '<div class="card"><div class="empty"><span class="card-icon">' + icon(iconName || 'compass', 24) + '</span>' +
      '<h3>' + esc(title) + '</h3><p>' + esc(text) + '</p>' +
      (href ? '<a class="btn btn-primary" href="' + href + '">' + esc(cta || 'Continue') + '</a>' : '') + '</div></div>';
  }

  function ringHtml(pct, fail) {
    var C = 2 * Math.PI * 68;
    var off = C * (1 - Math.max(0, Math.min(100, pct)) / 100);
    return '<div class="ring' + (fail ? ' is-fail' : '') + '" aria-hidden="true"><svg viewBox="0 0 164 164" width="164" height="164">' +
      '<circle class="ring-track" cx="82" cy="82" r="68" fill="none" stroke-width="12"/>' +
      '<circle class="ring-val" cx="82" cy="82" r="68" fill="none" stroke-width="12" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '"/></svg>' +
      '<div class="ring-center"><b>' + pct + '%</b><span>' + (fail ? 'Below 60' : 'Score') + '</span></div></div>';
  }

  function reviewItemHtml(q, pick, index) {
    var has = pick !== null && pick !== undefined;
    var ok = has && pick === q.a;
    var cls = ok ? 'ok' : has ? 'bad' : 'skip';
    var ic = ok ? 'check' : has ? 'x' : 'alert';
    var small = ok ? 'Your answer: ' + LETTERS[pick] + ' — correct'
      : has ? 'Your answer: ' + LETTERS[pick] + ' — correct answer is ' + LETTERS[q.a]
      : 'Not attempted — correct answer is ' + LETTERS[q.a];
    var opts = q.o.map(function (o, i) {
      var c = 'review-opt';
      if (i === q.a) c += ' is-correct';
      else if (has && pick === i) c += ' is-chosen-wrong';
      return '<div class="' + c + '"><strong>' + LETTERS[i] + '.</strong><span>' + esc(o) + (i === q.a ? ' ✓' : '') + '</span></div>';
    }).join('');
    return '<details class="review-item" data-result="' + cls + '"><summary>' +
      '<span class="review-status ' + cls + '">' + icon(ic, 14) + '</span>' +
      '<span class="review-q"><b>Q' + (index + 1) + '. ' + esc(q.q) + '</b><small>' + esc(small) + ' · ' + esc(AEC.subjectName(q.subject)) + ' · ' + esc(q.topic) + (q.curated ? ' · Curated practice' : '') + '</small></span>' +
      '<span class="caret">' + icon('chevron-down', 16) + '</span></summary>' +
      '<div class="review-body"><div class="review-opts">' + opts + '</div>' +
      '<div class="explain" style="margin-top:0"><div class="explain-head">' + icon('lightbulb', 16) + ' Why</div><p>' + esc(q.e) + '</p>' +
      '<span class="ref">' + icon('book', 13) + ' ' + esc(q.ref) + '</span></div></div></details>';
  }

  /* ================================== PRACTICE SETUP ================================== */

  function poolSubject(prefs) {
    return prefs.subject && prefs.subject !== 'any' ? prefs.subject : null;
  }

  function filteredPool(prefs) {
    var pool = AEC.questions.slice();
    var st = AEC.state.qstats;
    if (prefs.scope === 'subject') pool = pool.filter(function (q) { return q.subject === prefs.subject; });
    else if (prefs.scope === 'high-yield') pool = pool.filter(function (q) { return q.highYield; });
    else if (prefs.scope === 'unseen') pool = pool.filter(function (q) { return !(st[q.id] && st[q.id].seen > 0); });
    else if (prefs.scope === 'mistakes') {
      var m = {}; AEC.mistakeIds().forEach(function (id) { m[id] = 1; });
      pool = pool.filter(function (q) { return m[q.id]; });
    } else if (prefs.scope === 'bookmarks') {
      var b = {}; AEC.state.bookmarks.forEach(function (id) { b[id] = 1; });
      pool = pool.filter(function (q) { return b[q.id]; });
    } else if (prefs.scope === 'recall') pool = pool.filter(function (q) { return q.type === 'recall'; });
    var subj = poolSubject(prefs);
    if (subj) pool = pool.filter(function (q) { return q.subject === subj; });
    if (prefs.topic && prefs.topic !== 'any') pool = pool.filter(function (q) { return q.topic === prefs.topic; });
    if (prefs.difficulty !== 'any') pool = pool.filter(function (q) { return q.difficulty === +prefs.difficulty; });
    if (prefs.type !== 'any') pool = pool.filter(function (q) { return q.type === prefs.type; });
    return pool;
  }

  function scopeLabel(prefs) {
    switch (prefs.scope) {
      case 'subject': return AEC.subjectName(prefs.subject) + ' drill';
      case 'high-yield': return 'High-yield drill';
      case 'unseen': return 'Unseen questions';
      case 'mistakes': return 'Mistake bank';
      case 'bookmarks': return 'Bookmarked questions';
      case 'recall': return 'Recall drill';
      default: return 'Mixed practice';
    }
  }

  function startSession(ids, title) {
    practiceRun = {
      ids: ids.slice(),
      idx: 0,
      picks: ids.map(function () { return null; }),
      checked: ids.map(function () { return false; }),
      title: title || 'Practice session',
      startedAt: Date.now(),
      done: false
    };
    AEC.go('#/practice/run');
  }

  function startPracticeFromPrefs() {
    var pool = filteredPool(setupPrefs);
    if (!pool.length) { AEC.toast('No questions match those filters. Try widening the scope.', 'error'); return; }
    var picked = AEC.sample(pool, Math.min(setupPrefs.count, pool.length));
    startSession(picked.map(function (q) { return q.id; }), scopeLabel(setupPrefs));
  }

  function startQuickPractice(n) {
    var picked = AEC.sample(AEC.questions, Math.max(1, Math.min(n || 10, AEC.questions.length)));
    startSession(picked.map(function (q) { return q.id; }), 'Quick ' + picked.length + ' practice');
  }

  function startPracticeWithIds(ids, title) {
    var valid = (ids || []).filter(function (id) { return AEC.qById[id]; });
    if (!valid.length) { AEC.toast('There are no questions to practise in that set.', 'error'); return; }
    startSession(valid, title || 'Targeted practice');
  }

  function startTopicPractice(subject, topic) {
    var pool = AEC.questions.filter(function (q) { return q.subject === subject && q.topic === topic; });
    var picked = AEC.sample(pool, Math.min(10, pool.length));
    if (!picked.length) { AEC.toast('No questions found for that topic.', 'error'); return; }
    startSession(picked.map(function (q) { return q.id; }), topic + ' · ' + AEC.subjectName(subject));
  }

  AEC.startQuickPractice = startQuickPractice;
  AEC.startPracticeWithIds = startPracticeWithIds;
  AEC.startTopicPractice = startTopicPractice;

  function scopeCards() {
    var st = AEC.state.qstats;
    var unseen = AEC.questions.filter(function (q) { return !(st[q.id] && st[q.id].seen > 0); }).length;
    var mistakes = AEC.mistakeIds().length;
    var recall = AEC.questions.filter(function (q) { return q.type === 'recall'; }).length;
    var highYield = AEC.questions.filter(function (q) { return q.highYield; }).length;
    return [
      { key: 'mixed', icon: 'layers', title: 'Mixed set', desc: 'Random questions across all eight papers.', meta: AEC.questions.length + ' in bank' },
      { key: 'high-yield', icon: 'star', title: 'High-yield', desc: 'Curated most-probable set: law-heavy, high-weight topics from the blueprint and recalled pattern.', meta: highYield + ' curated' },
      { key: 'subject', icon: 'target', title: 'One subject', desc: 'Drill a single paper, e.g. Elections Act.', meta: '8 subjects' },
      { key: 'unseen', icon: 'sparkle', title: 'Unseen only', desc: 'Questions you have never attempted.', meta: unseen + ' unseen' },
      { key: 'mistakes', icon: 'refresh', title: 'Mistake bank', desc: 'Questions your latest attempt got wrong.', meta: mistakes + ' to resolve' },
      { key: 'bookmarks', icon: 'bookmark', title: 'Bookmarked', desc: 'Questions you saved with the bookmark button.', meta: AEC.state.bookmarks.length + ' saved' },
      { key: 'recall', icon: 'zap', title: 'Recall drill', desc: 'Direct factual questions, exam-style.', meta: recall + ' recall' }
    ];
  }

  function renderSetup(root) {
    AEC.setPage('MCQ Practice', 'Practice by subject, topic or weakness');
    var prefs = setupPrefs;
    var pool = filteredPool(prefs);
    var take = Math.min(prefs.count, pool.length);
    var subj = poolSubject(prefs);
    var topics = subj ? AEC.topicsOf(subj) : [];
    if (prefs.topic !== 'any' && topics.indexOf(prefs.topic) === -1) prefs.topic = 'any';

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('target', 15) + ' MCQ Practice</span>' +
      '<h2>Practise with instant feedback</h2>' +
      '<p class="lead">' + AEC.questions.length + ' questions across the eight syllabus subjects. Every answer comes with an explanation and a reference; wrong answers go straight into your mistake bank.</p></div>' +
      '<div class="row"><span class="chip chip-gold">' + icon('lightbulb', 13) + ' ' + AEC.mistakeIds().length + ' in mistake bank</span>' +
      '<span class="chip">' + icon('bookmark', 13) + ' ' + AEC.state.bookmarks.length + ' bookmarked</span></div></div>';

    html += '<div class="setup-layout"><div class="card"><h3 class="card-title">' + icon('compass', 20) + ' 1 · Choose a scope</h3>' +
      '<p class="card-sub mb-2">Pick what you want to work on. You can narrow it further below.</p>' +
      '<div class="scope-grid">' + scopeCards().map(function (c) {
        return '<button class="scope-opt' + (prefs.scope === c.key ? ' is-active' : '') + '" type="button" data-scope="' + c.key + '">' +
          '<span class="card-icon">' + icon(c.icon, 18) + '</span><span class="scope-copy"><b>' + esc(c.title) + '</b><span>' + esc(c.desc) + '</span></span>' +
          '<span class="chip chip-plain" style="margin-left:auto;flex:none">' + esc(c.meta) + '</span></button>';
      }).join('') + '</div>';

    html += '<hr class="divider" style="margin:20px 0 16px"><h3 class="card-title">' + icon('filter', 20) + ' 2 · Narrow it down</h3>';

    var topicField = '<div class="field"><label for="pf-topic">Topic</label><select class="select" id="pf-topic"' + (subj ? '' : ' disabled') + '>' +
      (subj ? '<option value="any">All topics in ' + esc(AEC.subjectName(subj)) + '</option>' + topics.map(function (t) {
        return '<option value="' + esc(t) + '"' + (prefs.topic === t ? ' selected' : '') + '>' + esc(t) + '</option>';
      }).join('') : '<option value="any">Choose a subject to filter by topic</option>') + '</select></div>';
    var diffField = '<div class="field"><label for="pf-diff">Difficulty</label><select class="select" id="pf-diff">' +
      '<option value="any"' + (prefs.difficulty === 'any' ? ' selected' : '') + '>Any level</option>' +
      '<option value="1"' + (prefs.difficulty === '1' ? ' selected' : '') + '>Easy — direct facts</option>' +
      '<option value="2"' + (prefs.difficulty === '2' ? ' selected' : '') + '>Moderate — exam standard</option>' +
      '<option value="3"' + (prefs.difficulty === '3' ? ' selected' : '') + '>Tricky — finer distinctions</option></select></div>';
    var typeField = '<div class="field"><label for="pf-type">Question style</label><select class="select" id="pf-type">' +
      '<option value="any"' + (prefs.type === 'any' ? ' selected' : '') + '>Both styles</option>' +
      '<option value="recall"' + (prefs.type === 'recall' ? ' selected' : '') + '>Recall — direct facts, exam-style</option>' +
      '<option value="practice"' + (prefs.type === 'practice' ? ' selected' : '') + '>Practice-style — applied / current</option></select></div>';
    var countField = '<div class="field"><span class="field-label">How many questions</span><div class="seg" role="group" aria-label="Number of questions">' +
      [5, 10, 20, 30, 50].map(function (n) {
        return '<button type="button" data-count="' + n + '" class="' + (prefs.count === n ? 'is-active' : '') + '">' + n + '</button>';
      }).join('') + '</div></div>';

    if (prefs.scope === 'subject') {
      html += '<div class="field mt-2"><span class="field-label">Subject</span><div class="filter-row">' + AEC.subjects.map(function (s) {
        return '<button type="button" class="filter-chip' + (prefs.subject === s.key ? ' is-active' : '') + '" data-subject="' + s.key + '">' +
          '<span class="dot" style="background:' + AEC.subjectColor(s.key) + '"></span>' + esc(s.name) + '<span class="count">' + s.marks + ' marks</span></button>';
      }).join('') + '</div></div>' +
        '<div class="grid g2 mt-2">' + topicField + diffField + '</div>' +
        '<div class="grid g2 mt-2">' + typeField + countField + '</div>';
    } else {
      html += '<div class="grid g2 mt-2"><div class="field"><label for="pf-subject">Subject filter</label>' +
        '<select class="select" id="pf-subject"><option value="any">All subjects</option>' + AEC.subjects.map(function (s) {
          return '<option value="' + s.key + '"' + (prefs.subject === s.key ? ' selected' : '') + '>' + esc(s.name) + ' (' + s.marks + ' marks)</option>';
        }).join('') + '</select></div>' + topicField + '</div>' +
        '<div class="grid g2 mt-2">' + diffField + typeField + '</div>' +
        '<div class="mt-2" style="max-width:420px">' + countField + '</div>';
    }

    html += '<div class="note-strip mt-3">' + icon('info', 15) + '<span>Practice pools are drawn from the question bank in this app. Items tagged <strong>Curated practice</strong> are curated statutory/recall study aids — not official, leaked, recalled or actual exam questions. Official 2025 marks per subject: English 10 · Islamiat 10 · Current Affairs 10 · Pakistan Affairs 10 · General Knowledge 10 · IQ 15 · Constitution 15 · Elections Act 20.</span></div></div>';

    /* Summary side */
    html += '<aside class="stack"><div class="card card-emerald"><span class="eyebrow on-dark">' + icon('play', 14) + ' Your session</span>' +
      '<h3 style="font-family:var(--font-display);font-size:1.3rem;margin-top:6px;color:#fdf8ea">' + esc(scopeLabel(prefs)) + '</h3>' +
      '<p class="small" style="color:rgba(239,232,214,.82);margin-top:5px">' + (subj ? esc(AEC.subjectName(subj)) + ' · ' : '') + esc(typeLabel(prefs.type === 'any' ? 'recall' : prefs.type) === 'Recall' && prefs.type === 'any' ? 'All question styles' : typeLabel(prefs.type)) +
      (prefs.topic !== 'any' ? ' · ' + esc(prefs.topic) : '') + ' · ' + (prefs.difficulty === 'any' ? 'any difficulty' : diffLabel(+prefs.difficulty).toLowerCase()) + '</p>' +
      '<div class="row between mt-3" style="padding-top:14px;border-top:1px solid rgba(232,204,138,.22)">' +
      '<div><div class="xs" style="color:rgba(239,232,214,.65);letter-spacing:.1em;text-transform:uppercase;font-weight:700">Matching questions</div>' +
      '<div style="font-family:var(--font-display);font-size:1.9rem;color:#fdf8ea;line-height:1.15">' + pool.length + '</div></div>' +
      '<div style="text-align:right"><div class="xs" style="color:rgba(239,232,214,.65);letter-spacing:.1em;text-transform:uppercase;font-weight:700">This set</div>' +
      '<div style="font-family:var(--font-display);font-size:1.9rem;color:var(--gold-300);line-height:1.15">' + take + '</div></div></div>' +
      '<button class="btn btn-gold btn-lg btn-block mt-3" type="button" id="pf-start"' + (pool.length ? '' : ' disabled') + '>' + icon('play', 18) + ' ' + (pool.length ? 'Start practice' : 'No questions match') + '</button>' +
      '<p class="xs mt-2" style="color:rgba(239,232,214,.62);text-align:center">Instant feedback · explanations · saved automatically</p></div>';

    html += '<div class="card card-pad-sm"><h3 class="card-title" style="font-size:.98rem">' + icon('lightbulb', 18) + ' How practice works</h3>' +
      '<ul class="stack-sm small muted" style="margin-top:8px;padding-left:1.1rem;list-style:disc">' +
      '<li>Pick an answer and it is marked immediately, with the explanation and reference.</li>' +
      '<li>Every attempt feeds your accuracy, mastery and mistake bank.</li>' +
      '<li>Got it wrong? Use <strong>Mistake bank</strong> to retry until it clears.</li>' +
      '<li>Want a clean scorecard? Use <a href="#/mock">Mock Exam</a> instead — no feedback until you submit.</li></ul></div>';

    if (AEC.mistakeIds().length) {
      html += '<div class="card card-gold card-pad-sm"><h3 class="card-title" style="font-size:.98rem">' + icon('refresh', 18) + ' ' + AEC.mistakeIds().length + ' question' + (AEC.mistakeIds().length === 1 ? '' : 's') + ' to resolve</h3>' +
        '<p class="small mt-1" style="color:#5f4510">Retry the questions your last attempt got wrong. A correct retry clears them from the bank.</p>' +
        '<button class="btn btn-outline btn-sm mt-2" type="button" data-scope="mistakes">' + icon('refresh', 14) + ' Retry mistakes</button></div>';
    }
    html += '</aside></div>';

    root.innerHTML = html;

    root.onclick = function (e) {
      var sc = e.target.closest('[data-scope]');
      if (sc) {
        var key = sc.dataset.scope;
        prefs.scope = key;
        if (key === 'subject') { if (!prefs.subject || prefs.subject === 'any') prefs.subject = 'english'; }
        else if (!(prefs.scope === 'subject')) prefs.subject = 'any';
        prefs.topic = 'any';
        renderSetup(root);
        return;
      }
      var sb = e.target.closest('[data-subject]');
      if (sb) { prefs.subject = sb.dataset.subject; prefs.topic = 'any'; renderSetup(root); return; }
      var cb = e.target.closest('[data-count]');
      if (cb) { prefs.count = +cb.dataset.count; renderSetup(root); return; }
      if (e.target.closest('#pf-start')) { startPracticeFromPrefs(); return; }
    };
    root.onchange = function (e) {
      var t = e.target;
      if (t.id === 'pf-subject') { prefs.subject = t.value; prefs.topic = 'any'; renderSetup(root); }
      else if (t.id === 'pf-topic') { prefs.topic = t.value; renderSetup(root); }
      else if (t.id === 'pf-diff') { prefs.difficulty = t.value; renderSetup(root); }
      else if (t.id === 'pf-type') { prefs.type = t.value; renderSetup(root); }
    };
  }

  /* ================================== PRACTICE RUNNER ================================== */

  function renderPracticeRun(root) {
    AEC.setPage('Practice session', 'MCQ Practice');
    root.onchange = null;

    if (!practiceRun || !practiceRun.ids.length) {
      root.innerHTML = emptyCard('No practice session is running', 'Set a scope and start a set. Sessions are kept in memory while the app stays open; your stats and history are saved.', '#/practice', 'Set up practice', 'target');
      return;
    }
    if (practiceRun.done) return renderPracticeSummary(root);

    var run = practiceRun, total = run.ids.length, i = Math.min(run.idx, total - 1);
    var q = AEC.qById[run.ids[i]];
    var pick = run.picks[i], checked = !!run.checked[i];
    var isLast = i === total - 1;

    var opts = q.o.map(function (o, k) {
      var cls = 'opt';
      if (checked) {
        if (k === q.a) cls += ' is-correct';
        else if (k === pick) cls += ' is-wrong';
        else cls += ' is-dim';
      }
      return '<button class="' + cls + '" type="button" data-opt="' + k + '"' + (checked ? ' disabled' : '') + '>' +
        '<span class="opt-letter">' + LETTERS[k] + '</span><span class="opt-text">' + esc(o) + '</span>' +
        '<span class="opt-mark">' + icon(k === q.a && checked ? 'check' : 'x', 18) + '</span></button>';
    }).join('');

    var explain = '';
    if (checked) {
      var ok = pick === q.a;
      explain = '<div class="explain ' + (ok ? 'is-correct' : 'is-wrong') + '">' +
        '<div class="explain-head">' + icon(ok ? 'check' : 'x', 18) + (ok ? 'Correct' : 'Not quite — the correct answer is ' + LETTERS[q.a]) + '</div>' +
        '<p>' + esc(q.e) + '</p><span class="ref">' + icon('book', 13) + ' ' + esc(q.ref) + '</span></div>';
    } else {
      explain = '<div class="note-strip mt-3">' + icon('info', 15) + '<span>Choose the best answer. Your choice is locked in and explained straight away.</span></div>';
    }

    var bm = AEC.isBookmarked(q.id);

    var html = '<div class="quiz-wrap">' +
      '<div class="quiz-top">' +
        '<a class="btn btn-ghost btn-sm" href="#/practice" id="pr-exit">' + icon('arrow-left', 15) + ' End session</a>' +
        '<div class="quiz-progress"><div class="bar"><i style="width:' + Math.round(((i + 1) / total) * 100) + '%"></i></div>' +
        '<span class="quiz-count">Question ' + (i + 1) + ' of ' + total + '</span></div>' +
        '<span class="quiz-timer">' + icon('clock', 16) + ' <span id="pr-timer">' + AEC.fmtClock((Date.now() - run.startedAt) / 1000) + '</span></span>' +
      '</div>' +

      '<div class="q-card">' +
        '<div class="q-meta">' + qMetaChips(q) +
          '<button class="btn btn-ghost btn-sm chip' + (bm ? ' chip-gold' : '') + '" type="button" data-bookmark aria-pressed="' + (bm ? 'true' : 'false') + '" style="margin-left:auto">' +
          icon('bookmark', 14) + ' ' + (bm ? 'Bookmarked' : 'Bookmark') + '</button></div>' +
        '<div class="q-text"><span class="qnum">Q' + (i + 1) + '.</span>' + esc(q.q) + '</div>' +
        '<div class="opts" role="group" aria-label="Answer options">' + opts + '</div>' +
        explain +
      '</div>' +

      '<div class="quiz-actions">' +
        '<button class="btn btn-outline" type="button" id="pr-prev"' + (i === 0 ? ' disabled' : '') + '>' + icon('arrow-left', 16) + ' Previous</button>' +
        '<div class="group">' +
          (!checked && !isLast ? '<button class="btn btn-ghost" type="button" id="pr-skip">Skip' + icon('arrow-right', 16) + '</button>' : '') +
          (isLast
            ? '<button class="btn btn-primary" type="button" id="pr-finish">' + icon('flag', 16) + ' Finish session</button>'
            : '<button class="btn btn-primary" type="button" id="pr-next">Next question ' + icon('arrow-right', 16) + '</button>') +
        '</div>' +
      '</div>' +
      '<p class="xs muted center">Session: ' + esc(run.title) + ' · progress on each question is saved as you go.</p>' +
    '</div>';

    root.innerHTML = html;

    root.onclick = function (e) {
      var opt = e.target.closest('[data-opt]');
      if (opt) {
        if (run.checked[i]) return;
        var k = +opt.dataset.opt;
        run.picks[i] = k; run.checked[i] = true;
        AEC.recordAnswer(q.id, k);
        AEC.markActivity(1, 'practice');
        AEC.save();
        renderPracticeRun(root);
        return;
      }
      if (e.target.closest('[data-bookmark]')) {
        var on = AEC.toggleBookmark(q.id);
        AEC.toast(on ? 'Bookmarked — find it under MCQ Practice → Bookmarked' : 'Bookmark removed');
        renderPracticeRun(root);
        return;
      }
      if (e.target.closest('#pr-exit')) { e.preventDefault(); confirmExitRun(root); return; }
      if (e.target.closest('#pr-prev')) { if (run.idx > 0) { run.idx--; renderPracticeRun(root); } return; }
      if (e.target.closest('#pr-next') || e.target.closest('#pr-skip')) { if (run.idx < total - 1) { run.idx++; renderPracticeRun(root); } return; }
      if (e.target.closest('#pr-finish')) { finishPractice(); return; }
    };

    clearInterval(run._timer);
    run._timer = setInterval(function () {
      var el = document.getElementById('pr-timer');
      if (!el) { clearInterval(run._timer); return; }
      el.textContent = AEC.fmtClock((Date.now() - run.startedAt) / 1000);
    }, 1000);
    AEC.onLeave(function () { clearInterval(run._timer); });
  }

  function confirmExitRun(root) {
    if (practiceRun && practiceRun.idx > 0 || (practiceRun && practiceRun.checked.some(Boolean))) {
      AEC.confirm({
        title: 'End this practice session?',
        message: 'Questions you have already checked stay in your stats, but the unfinished set will be closed and its summary will not be recorded.',
        confirmLabel: 'End session', cancelLabel: 'Keep practising',
        onConfirm: function () { practiceRun = null; AEC.go('#/practice'); }
      });
    } else {
      practiceRun = null;
      AEC.go('#/practice');
    }
  }

  function finishPractice() {
    var run = practiceRun;
    if (!run || run.done) return;
    var correct = 0, wrong = 0, skipped = 0;
    run.ids.forEach(function (id, i) {
      if (!run.checked[i]) { skipped++; return; }
      if (run.picks[i] === AEC.qById[id].a) correct++; else wrong++;
    });
    run.done = true;
    run.finishedAt = Date.now();
    run.result = { correct: correct, wrong: wrong, skipped: skipped, total: run.ids.length, pct: Math.round((correct / run.ids.length) * 100) };
    clearInterval(run._timer);
    AEC.state.practiceHistory.unshift({
      at: run.finishedAt, title: run.title, total: run.ids.length, correct: correct, wrong: wrong, skipped: skipped, pct: run.result.pct
    });
    AEC.state.practiceHistory = AEC.state.practiceHistory.slice(0, 80);
    AEC.state.activity.sessions.practice = (AEC.state.activity.sessions.practice || 0) + 1;
    AEC.save();
    AEC.go('#/practice/run');
  }

  function renderPracticeSummary(root) {
    var run = practiceRun;
    var res = run.result;
    var answered = res.total - res.skipped;
    var weakIds = [];
    run.ids.forEach(function (id, i) { if (run.checked[i] && run.picks[i] !== AEC.qById[id].a) weakIds.push(id); });

    var html = '<div class="quiz-wrap" style="max-width:940px">' +
      '<div class="card result-hero">' + ringHtml(res.pct, res.pct < 60) +
      '<div><span class="eyebrow">' + icon('check', 15) + ' Session complete</span>' +
      '<h2 class="result-title" style="margin-top:6px">' + esc(run.title) + '</h2>' +
      '<p class="result-sub">You answered ' + answered + ' of ' + res.total + ' questions in ' + AEC.fmtClock((run.finishedAt - run.startedAt) / 1000, true) + '.' +
        (res.wrong ? ' Wrong answers are waiting in your mistake bank — retry them below.' : res.skipped ? ' Skipped questions were not added to your mistake bank.' : ' Clean sheet.') + '</p>' +
      '<div class="result-stats">' +
        '<span class="result-pill badge-pass">' + icon('check', 14) + ' ' + res.correct + ' correct</span>' +
        '<span class="result-pill badge-fail">' + icon('x', 14) + ' ' + res.wrong + ' wrong</span>' +
        '<span class="result-pill chip">' + icon('clock', 14) + ' ' + res.skipped + ' skipped</span>' +
        '<span class="result-pill chip">' + res.pct + '% accuracy on this set</span></div>' +
      '<div class="row mt-3">' +
        (weakIds.length ? '<button class="btn btn-primary" type="button" id="ps-retry">' + icon('refresh', 16) + ' Retry the ' + weakIds.length + ' wrong</button>' : '') +
        '<button class="btn btn-outline" type="button" id="ps-new">' + icon('target', 16) + ' New practice set</button>' +
        '<a class="btn btn-outline" href="#/mock">' + icon('mock', 16) + ' Take a mock</a></div>' +
      '</div></div>' +
      '<div class="section-head" style="margin-top:6px"><div><h2 class="section-title" style="font-size:1.2rem">' + icon('list', 20) + ' Review every question</h2>' +
      '<p class="section-sub">Click a question to see your answer, the correct option, the explanation and the reference.</p></div></div>' +
      '<div class="review-list">' + run.ids.map(function (id, i) {
        return reviewItemHtml(AEC.qById[id], run.checked[i] ? run.picks[i] : null, i);
      }).join('') + '</div></div>';

    root.innerHTML = html;
    root.onclick = function (e) {
      if (e.target.closest('#ps-retry')) { startPracticeWithIds(weakIds, 'Retry wrong answers'); return; }
      if (e.target.closest('#ps-new')) { practiceRun = null; AEC.go('#/practice'); return; }
    };
  }

  /* ================================== SPOTLIGHT ================================== */

  function renderSpotlight(root, qid) {
    AEC.setPage('Question spotlight', 'MCQ Practice');
    var q = AEC.qById[qid];
    var pick = null, checked = false;
    root.onchange = null;

    function paint() {
      var opts = q.o.map(function (o, k) {
        var cls = 'opt';
        if (checked) {
          if (k === q.a) cls += ' is-correct';
          else if (k === pick) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        return '<button class="' + cls + '" type="button" data-opt="' + k + '"' + (checked ? ' disabled' : '') + '>' +
          '<span class="opt-letter">' + LETTERS[k] + '</span><span class="opt-text">' + esc(o) + '</span>' +
          '<span class="opt-mark">' + icon(k === q.a && checked ? 'check' : 'x', 18) + '</span></button>';
      }).join('');
      var bm = AEC.isBookmarked(q.id);
      var explain = '';
      if (checked) {
        var ok = pick === q.a;
        explain = '<div class="explain ' + (ok ? 'is-correct' : 'is-wrong') + '"><div class="explain-head">' + icon(ok ? 'check' : 'x', 18) +
          (ok ? 'Correct' : 'Not quite — the correct answer is ' + LETTERS[q.a]) + '</div><p>' + esc(q.e) + '</p>' +
          '<span class="ref">' + icon('book', 13) + ' ' + esc(q.ref) + '</span></div>';
      }
      var tried = (AEC.state.qstats[q.id] && AEC.state.qstats[q.id].seen) || 0;
      root.innerHTML = '<div class="quiz-wrap">' +
        '<div class="row between"><a class="btn btn-ghost btn-sm" href="#/practice">' + icon('arrow-left', 15) + ' Practice setup</a>' +
        '<span class="chip">' + icon('target', 13) + ' Question spotlight' + (tried ? ' · attempted ' + tried + '×' : '') + '</span></div>' +
        '<div class="q-card"><div class="q-meta">' + qMetaChips(q) +
        '<button class="btn btn-ghost btn-sm chip' + (bm ? ' chip-gold' : '') + '" type="button" data-bookmark aria-pressed="' + (bm ? 'true' : 'false') + '" style="margin-left:auto">' +
        icon('bookmark', 14) + ' ' + (bm ? 'Bookmarked' : 'Bookmark') + '</button></div>' +
        '<div class="q-text">' + esc(q.q) + '</div><div class="opts">' + opts + '</div>' + explain + '</div>' +
        '<div class="quiz-actions"><div class="group">' +
        '<button class="btn btn-outline btn-sm" type="button" data-act="topic">' + icon('layers', 15) + ' Practise this topic (up to 10)</button>' +
        '<button class="btn btn-outline btn-sm" type="button" data-act="next">' + icon('refresh', 15) + ' Another from this topic</button>' +
        '<a class="btn btn-soft btn-sm" href="#/learn/' + q.subject + '">' + icon('book', 15) + ' Read the notes</a>' +
        '</div></div></div>';
    }

    root.onclick = function (e) {
      if (!e.target.closest('#view')) return;
      var opt = e.target.closest('[data-opt]');
      if (opt && !checked) {
        pick = +opt.dataset.opt; checked = true;
        AEC.recordAnswer(qid, pick);
        AEC.markActivity(1, 'practice');
        paint();
        return;
      }
      if (e.target.closest('[data-bookmark]')) {
        var on = AEC.toggleBookmark(q.id);
        AEC.toast(on ? 'Bookmarked' : 'Bookmark removed');
        paint();
        return;
      }
      var act = e.target.closest('[data-act]');
      if (!act) return;
      if (act.dataset.act === 'topic') { startTopicPractice(q.subject, q.topic); return; }
      if (act.dataset.act === 'next') {
        var others = AEC.questionsOf(q.subject).filter(function (x) { return x.topic === q.topic && x.id !== q.id; });
        if (!others.length) { AEC.toast('No other question in this topic yet.'); return; }
        AEC.go('#/practice/q/' + AEC.sample(others, 1)[0].id);
      }
    };
    paint();
  }

  /* ================================== MOCK EXAM ENGINE ================================== */

  var mockTimer = null;
  var mockPaletteOpen = true;
  var submittingMock = false;

  function draftProgress(d) {
    var answered = 0;
    d.ids.forEach(function (_, i) { if (d.picks[i] !== undefined && d.picks[i] !== null) answered++; });
    return answered;
  }

  function draftRemaining(d) {
    if (!d) return 0;
    if (d.paused) return Math.max(0, d.remainingMs == null ? d.minutes * 60000 : d.remainingMs);
    return Math.max(0, d.endsAt - Date.now());
  }

  function createDraft(mode, subject, ids, minutes) {
    var now = Date.now();
    AEC.state.mockDraft = {
      id: 'mock-' + now, mode: mode, subject: subject || null, ids: ids,
      picks: {}, marked: {}, idx: 0,
      startedAt: now, resumedAt: now, spentMs: 0,
      endsAt: now + minutes * 60000, remainingMs: minutes * 60000,
      minutes: minutes, paused: false
    };
    AEC.save();
    AEC.go('#/mock/run');
  }

  function guardDraft(fn) {
    if (AEC.state.mockDraft) {
      AEC.confirm({
        title: 'Replace your unfinished mock?',
        message: 'You have a mock in progress. Starting a new paper will discard it — including its saved answers and remaining time.',
        confirmLabel: 'Discard it and start new', cancelLabel: 'Keep my draft', danger: true,
        onConfirm: fn
      });
    } else fn();
  }

  function startFullMock() {
    guardDraft(function () {
      var bp = AEC.blueprint.mockQuestions || {};
      var ids = [], used = {};
      AEC.subjects.forEach(function (sub) {
        AEC.sample(AEC.questionsOf(sub.key), bp[sub.key] || 0).forEach(function (q) { ids.push(q.id); used[q.id] = 1; });
      });
      if (ids.length < 100) {
        AEC.sample(AEC.questions.filter(function (q) { return !used[q.id]; }), 100 - ids.length).forEach(function (q) { ids.push(q.id); });
      }
      createDraft('full', null, ids, AEC.blueprint.mockMinutes || 100);
    });
  }

  function startSubjectMock(key) {
    guardDraft(function () {
      var bank = AEC.questionsOf(key);
      if (!bank.length) { AEC.toast('No questions in that subject bank yet.', 'error'); return; }
      var n = Math.min(AEC.blueprint.mockQuestions[key] || 15, bank.length);
      var qs = AEC.sample(bank, n);
      createDraft('subject', key, qs.map(function (q) { return q.id; }), n);
    });
  }

  AEC.startFullMock = startFullMock;
  AEC.startSubjectMock = startSubjectMock;

  function resumeDraft() {
    var d = AEC.state.mockDraft;
    if (!d || !d.paused) return;
    var now = Date.now();
    d.paused = false;
    d.resumedAt = now;
    d.endsAt = now + Math.max(0, d.remainingMs == null ? d.minutes * 60000 : d.remainingMs);
    AEC.save();
  }

  function pauseDraft() {
    var d = AEC.state.mockDraft;
    if (!d) return;
    var now = Date.now();
    d.spentMs = (d.spentMs || 0) + Math.max(0, now - (d.resumedAt || now));
    d.remainingMs = Math.max(0, d.endsAt - now);
    d.paused = true;
    AEC.save();
  }

  function submitMock(auto) {
    var d = AEC.state.mockDraft;
    if (!d || submittingMock) return;
    submittingMock = true;
    clearInterval(mockTimer);

    var total = d.ids.length, correct = 0, wrong = 0, skipped = 0;
    var ids = [], picks = [], bsMap = {}, bsOrder = [];
    AEC.subjects.forEach(function (s) { bsMap[s.key] = { key: s.key, name: s.name, total: 0, correct: 0 }; });

    d.ids.forEach(function (id, i) {
      var q = AEC.qById[id];
      if (!q) return;
      var pick = d.picks[i];
      if (pick === undefined) pick = null;
      if (pick !== null && (pick < 0 || pick > 3)) pick = null;
      ids.push(id); picks.push(pick);
      var b = bsMap[q.subject];
      if (!b) { b = bsMap[q.subject] = { key: q.subject, name: AEC.subjectName(q.subject), total: 0, correct: 0 }; }
      if (bsOrder.indexOf(q.subject) === -1) bsOrder.push(q.subject);
      b.total++;
      if (pick === null) { skipped++; return; }
      var ok = AEC.recordAnswer(id, pick);
      if (ok) { correct++; b.correct++; } else wrong++;
    });

    var bySubject = AEC.subjects.map(function (s) { return bsMap[s.key]; }).filter(function (b) { return b && b.total > 0; });
    var now = Date.now();
    var spent = (d.spentMs || 0) + (d.paused ? 0 : Math.max(0, now - (d.resumedAt || now)));
    spent = Math.min(spent, d.minutes * 60000);
    var pct = total ? Math.round((correct / total) * 100) : 0;
    var passPct = AEC.blueprint.passPercent || 60;

    var last = {
      id: d.id, at: now, mode: d.mode, subject: d.subject, total: total,
      correct: correct, wrong: wrong, skipped: skipped, pct: pct, pass: pct >= passPct, passPct: passPct,
      minutes: d.minutes, usedSec: Math.round(spent / 1000), ids: ids, picks: picks, bySubject: bySubject, auto: !!auto
    };

    AEC.state.lastMock = last;
    AEC.state.mockHistory.unshift({
      id: d.id, at: now, mode: d.mode, subject: d.subject, total: total, correct: correct,
      skipped: skipped, pct: pct, pass: last.pass, usedSec: last.usedSec, auto: !!auto
    });
    AEC.state.mockHistory = AEC.state.mockHistory.slice(0, 60);
    AEC.state.mockDraft = null;
    AEC.markActivity(total, 'mock');
    AEC.save();
    submittingMock = false;

    if (auto) AEC.toast('Time is up — your paper was submitted automatically.', 'error');
    else AEC.toast('Paper submitted — ' + correct + '/' + total + ' (' + pct + '%)', last.pass ? 'success' : 'info');
    AEC.go('#/mock/result');
  }

  function pctSafe(n, d) { return d ? Math.round((n / d) * 100) : 0; }

  function renderMockRun(root) {
    AEC.setPage('Mock exam', 'Mock Exam');
    root.onchange = null;
    var d = AEC.state.mockDraft;
    if (!d) {
      root.innerHTML = emptyCard('No mock is in progress', 'Start a full 100-question mock or a subject mock from the Mock Exam page.', '#/mock', 'Go to Mock Exam', 'mock');
      return;
    }
    if (d.paused) { resumeDraft(); d = AEC.state.mockDraft; }
    if (draftRemaining(d) <= 0) { submitMock(true); return; }

    var total = d.ids.length;
    var passPct = AEC.blueprint.passPercent || 60;
    var title = d.mode === 'full' ? 'Full mock exam' : AEC.subjectName(d.subject) + ' mock';
    mockPaletteOpen = window.innerWidth > 1100;

    if (d.idx == null || d.idx < 0 || d.idx >= total) d.idx = 0;

    function paintTimer() {
      var el = document.getElementById('mock-timer');
      var dd = AEC.state.mockDraft;
      if (!el || !dd) return;
      var rem = draftRemaining(dd);
      el.textContent = AEC.fmtClock(rem / 1000, true);
      el.classList.toggle('is-warn', rem <= 10 * 60000 && rem > 2 * 60000);
      el.classList.toggle('is-danger', rem <= 2 * 60000);
    }

    function paint() {
      var i = d.idx;
      var q = AEC.qById[d.ids[i]];
      var pick = d.picks[i];
      var marked = !!d.marked[i];
      var answered = draftProgress(d);

      var pal = d.ids.map(function (_, k) {
        var c = 'pal-btn';
        if (d.picks[k] !== undefined && d.picks[k] !== null) c += ' is-answered';
        if (d.marked[k]) c += ' is-marked';
        if (k === i) c += ' is-current';
        return '<button class="' + c + '" type="button" data-jump="' + k + '" aria-label="Question ' + (k + 1) + (d.picks[k] != null ? ', answered' : ', unanswered') + (d.marked[k] ? ', flagged' : '') + '">' + (k + 1) + '</button>';
      }).join('');

      var subjBars = '';
      if (d.mode === 'full') {
        var counts = {};
        d.ids.forEach(function (id, k) {
          var s = AEC.qById[id].subject;
          if (!counts[s]) counts[s] = { n: 0, a: 0 };
          counts[s].n++;
          if (d.picks[k] !== undefined && d.picks[k] !== null) counts[s].a++;
        });
        subjBars = '<div class="stack-sm mt-2">' + AEC.subjects.map(function (s) {
          var c = counts[s.key]; if (!c) return '';
          return '<div class="meter-row" style="margin-bottom:0"><span class="xs muted"><span class="dot" style="background:' + AEC.subjectColor(s.key) + ';margin-right:5px"></span>' + esc(s.name) + '</span><span class="xs strong">' + c.a + '/' + c.n + '</span></div>';
        }).join('') + '</div>';
      }

      var opts = q.o.map(function (o, k) {
        return '<button class="opt' + (pick === k ? ' is-selected' : '') + '" type="button" data-opt="' + k + '">' +
          '<span class="opt-letter">' + LETTERS[k] + '</span><span class="opt-text">' + esc(o) + '</span>' +
          '<span class="opt-mark">' + icon('check', 18) + '</span></button>';
      }).join('');

      root.innerHTML = '<div class="stack">' +
        '<div class="exam-bar no-print">' +
          '<div class="exam-bar-title"><strong>' + esc(title) + '</strong><small>' + total + ' questions · ' + d.minutes + ' minutes · pass ' + passPct + '%</small></div>' +
          '<div class="exam-bar-mid">' +
            '<span class="exam-timer" id="mock-timer" role="timer" aria-label="Time remaining">' + AEC.fmtClock(draftRemaining(d) / 1000, true) + '</span>' +
            '<span class="chip chip-plain exam-answered">Answered <b>' + answered + '</b> / ' + total + '</span>' +
          '</div>' +
          '<div class="row nowrap" style="gap:6px">' +
            '<button class="btn btn-outline btn-sm" id="mock-pause" type="button">' + icon('pause', 14) + ' Pause &amp; exit</button>' +
            '<button class="btn btn-gold btn-sm" id="mock-submit-top" type="button">' + icon('flag', 14) + ' Submit</button>' +
          '</div>' +
        '</div>' +

        '<div class="mock-layout">' +
          '<div class="mock-main">' +
            '<div class="q-card">' +
              '<div class="q-meta">' + qMetaChips(q) + '<span class="chip chip-gold" style="margin-left:auto">Q' + (i + 1) + ' of ' + total + '</span></div>' +
              '<div class="q-text"><span class="qnum">Q' + (i + 1) + '.</span>' + esc(q.q) + '</div>' +
              '<div class="opts" role="group" aria-label="Answer options">' + opts + '</div>' +
              '<div class="q-toolbar">' +
                '<div class="row"><button class="btn btn-ghost btn-sm" id="mock-clear" type="button"' + (pick == null ? ' disabled' : '') + '>' + icon('x', 14) + ' Clear response</button>' +
                '<span class="form-hint">Answers save automatically. No feedback until you submit.</span></div>' +
                '<div class="row">' +
                  '<button class="btn ' + (marked ? 'btn-gold' : 'btn-outline') + ' btn-sm" id="mock-flag" type="button" aria-pressed="' + (marked ? 'true' : 'false') + '">' + icon('flag', 14) + ' ' + (marked ? 'Flagged' : 'Flag for review') + '</button>' +
                  '<button class="btn btn-outline btn-sm" id="mock-prev" type="button"' + (i === 0 ? ' disabled' : '') + '>' + icon('arrow-left', 14) + ' Prev</button>' +
                  '<button class="btn btn-primary btn-sm" id="mock-next" type="button">' + (i === total - 1 ? 'Finish &amp; submit ' : 'Next ') + icon(i === total - 1 ? 'flag' : 'arrow-right', 14) + '</button>' +
                '</div>' +
              '</div>' +
            '</div>' +
            '<p class="xs muted center">Flag a question to come back to it. Blank answers score zero — there is no negative marking in this practice mock.</p>' +
          '</div>' +

          '<aside class="mock-side no-print">' +
            '<div class="palette-card card' + (mockPaletteOpen ? '' : ' is-collapsed') + '">' +
              '<div class="palette-head"><h4>Question palette</h4>' +
              '<button class="btn btn-ghost btn-sm palette-toggle" id="pal-toggle" type="button">' + (mockPaletteOpen ? 'Hide' : 'Show') + '</button></div>' +
              '<div class="palette" role="group" aria-label="Jump to question">' + pal + '</div>' +
              '<div class="pal-legend"><span><i class="pal-swatch ans"></i> Answered</span><span><i class="pal-swatch"></i> Blank</span><span><i class="pal-swatch mk"></i> Flagged</span><span><i class="pal-swatch cu"></i> Current</span></div>' +
            '</div>' +
            '<div class="card card-pad-sm"><div class="meter-row" style="margin-bottom:5px"><span class="small strong">Paper progress</span><span class="small muted">' + answered + ' / ' + total + '</span></div>' +
              '<div class="bar bar-thin"><i style="width:' + pctSafe(answered, total) + '%"></i></div>' + subjBars + '</div>' +
            '<button class="btn btn-primary btn-block" id="mock-submit-side" type="button">' + icon('flag', 16) + ' Submit paper</button>' +
          '</aside>' +
        '</div>' +
      '</div>';

      paintTimer();
    }

    function askSubmit() {
      var dd = AEC.state.mockDraft;
      if (!dd) return;
      var ans = draftProgress(dd), tot = dd.ids.length, rem = draftRemaining(dd);
      AEC.confirm({
        title: 'Submit this paper?',
        html: '<p>You have answered <strong>' + ans + ' of ' + tot + '</strong> questions; <strong>' + (tot - ans) + '</strong> are still blank. Time remaining: <strong>' + AEC.fmtClock(rem / 1000, true) + '</strong>.</p>' +
          '<p class="small muted" style="margin-top:8px">Once submitted the paper is scored automatically and you can review every question with explanations. This cannot be undone.</p>',
        confirmLabel: 'Submit and score', cancelLabel: 'Back to the paper',
        onConfirm: function () { submitMock(false); }
      });
    }

    function askPause() {
      AEC.confirm({
        title: 'Pause and exit the mock?',
        message: 'The clock stops and your answers are kept. Resume from the Mock Exam page — the timer continues from the time you have left.',
        confirmLabel: 'Pause & exit', cancelLabel: 'Stay in the exam',
        onConfirm: function () { pauseDraft(); clearInterval(mockTimer); AEC.go('#/mock'); }
      });
    }

    root.onclick = function (e) {
      var dd = AEC.state.mockDraft;
      if (!dd) return;
      var jump = e.target.closest('[data-jump]');
      if (jump) { dd.idx = +jump.dataset.jump; AEC.save(); paint(); return; }
      var opt = e.target.closest('[data-opt]');
      if (opt) {
        var k = +opt.dataset.opt;
        if (dd.picks[dd.idx] === k) delete dd.picks[dd.idx]; else dd.picks[dd.idx] = k;
        AEC.save(); paint(); return;
      }
      if (e.target.closest('#mock-clear')) { delete dd.picks[dd.idx]; AEC.save(); paint(); return; }
      if (e.target.closest('#mock-flag')) { if (dd.marked[dd.idx]) delete dd.marked[dd.idx]; else dd.marked[dd.idx] = true; AEC.save(); paint(); return; }
      if (e.target.closest('#mock-prev')) { if (dd.idx > 0) { dd.idx--; AEC.save(); paint(); } return; }
      if (e.target.closest('#mock-next')) { if (dd.idx < dd.ids.length - 1) { dd.idx++; AEC.save(); paint(); } else askSubmit(); return; }
      if (e.target.closest('#mock-pause')) { askPause(); return; }
      if (e.target.closest('#mock-submit-top') || e.target.closest('#mock-submit-side')) { askSubmit(); return; }
      if (e.target.closest('#pal-toggle')) {
        mockPaletteOpen = !mockPaletteOpen;
        var pc = root.querySelector('.palette-card'), pb = root.querySelector('#pal-toggle');
        if (pc) pc.classList.toggle('is-collapsed', !mockPaletteOpen);
        if (pb) pb.textContent = mockPaletteOpen ? 'Hide' : 'Show';
      }
    };

    paint();

    clearInterval(mockTimer);
    mockTimer = setInterval(function () {
      var dd = AEC.state.mockDraft;
      if (!dd || dd.paused) return;
      if (dd.endsAt - Date.now() <= 0) { paintTimer(); submitMock(true); return; }
      paintTimer();
    }, 500);
    AEC.onLeave(function () { clearInterval(mockTimer); });
  }

  /* ================================== MOCK HOME ================================== */

  function renderMockHome(root) {
    AEC.setPage('Mock Exam', 'Full papers & subject mocks');
    var s = AEC.state, bp = AEC.blueprint, syl = AEC.exam.syllabus || {};
    var draft = s.mockDraft, last = s.lastMock;

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('mock', 15) + ' Mock Exam</span>' +
      '<h2>One hundred questions. One hundred minutes. Sixty to pass.</h2>' +
      '<p class="lead">Full mocks copy the official 2025 mark distribution subject by subject. No feedback until you submit — then every question is explained and weak areas are pointed out.</p></div>' +
      '<div class="row"><span class="chip chip-gold">' + icon('clock', 13) + ' ' + (bp.mockMinutes || 100) + '-minute practice timer</span><span class="chip chip-green">Pass ' + (bp.passPercent || 60) + '%</span></div></div>';

    if (draft) {
      var dn = draft.ids.length, da = draftProgress(draft);
      html += '<div class="card card-gold"><div class="row between" style="align-items:flex-start">' +
        '<div class="row" style="align-items:flex-start;flex-wrap:nowrap"><span class="card-icon gold">' + icon('clock', 20) + '</span>' +
        '<div><h3 class="card-title" style="font-size:1.06rem">Unfinished mock: ' + esc(draft.mode === 'full' ? 'Full mock' : AEC.subjectName(draft.subject) + ' mock') + '</h3>' +
        '<p class="small" style="color:#5f4510;margin-top:3px">' + da + ' of ' + dn + ' answered · ' + AEC.fmtClock(draftRemaining(draft) / 1000, true) + ' left' + (draft.paused ? ' · paused' : ' · clock running') + '</p>' +
        '<p class="xs muted" style="margin-top:3px">' + (draft.paused ? 'Resume to restart the clock from the time you have left.' : 'The clock keeps running while you are away — resume now.') + '</p></div></div>' +
        '<div class="row" style="flex:none"><a class="btn btn-primary" href="#/mock/run">' + icon('play', 16) + ' Resume paper</a>' +
        '<button class="btn btn-outline" type="button" data-discard-draft>' + icon('trash', 15) + ' Discard</button></div></div></div>';
    }

    /* Full mock + last result */
    html += '<div class="grid g2" style="grid-template-columns:minmax(0,1.18fr) minmax(0,.82fr)">';
    html += '<div class="card card-emerald"><span class="eyebrow on-dark">' + icon('mock', 14) + ' Full paper</span>' +
      '<h3 style="font-family:var(--font-display);font-size:1.55rem;color:#fdf8ea;margin-top:7px">Full mock exam</h3>' +
      '<p class="small" style="color:rgba(239,232,214,.82);margin-top:6px;max-width:58ch">' + esc(bp.note || 'A practice blueprint that mirrors the official 100-mark distribution.') + '</p>' +
      '<div class="bp-grid mt-3">' + AEC.subjects.map(function (sub) {
        return '<div class="bp-cell"><span class="dot" style="background:' + AEC.subjectColor(sub.key) + '"></span><span>' + esc(sub.name) + '</span><b>' + (bp.mockQuestions[sub.key] || 0) + '</b></div>';
      }).join('') + '</div>' +
      '<div class="row mt-3" style="align-items:center"><button class="btn btn-gold btn-lg" type="button" data-start-full>' + icon('play', 18) + ' Start full mock</button>' +
      '<span class="xs" style="color:rgba(239,232,214,.68)">100 questions · ' + (bp.mockMinutes || 100) + ' min · auto-submits at zero</span></div></div>';

    if (last) {
      var lastTitle = last.mode === 'full' ? 'Full mock' : AEC.subjectName(last.subject) + ' mock';
      html += '<div class="card"><div class="card-head"><div><h3 class="card-title">' + icon('trophy', 20) + ' Last result</h3>' +
        '<p class="card-sub">' + esc(lastTitle) + ' · ' + AEC.fmtDateTime(last.at) + '</p></div>' +
        '<span class="chip ' + (last.pass ? 'badge-pass' : 'badge-fail') + '">' + (last.pass ? 'Pass' : 'Below 60%') + '</span></div>' +
        '<div class="row" style="gap:18px;align-items:center">' +
        '<div style="font-family:var(--font-display);font-size:2.7rem;line-height:1;color:' + (last.pass ? 'var(--emerald-700)' : 'var(--gold-700)') + '">' + last.pct + '<span style="font-size:1.2rem">%</span></div>' +
        '<div class="small muted">' + last.correct + ' correct of ' + last.total + ' · ' + last.wrong + ' wrong · ' + last.skipped + ' blank<br>Time used ' + AEC.fmtClock(last.usedSec || 0, true) + ' of ' + last.minutes + ':00' + (last.auto ? ' · auto-submitted' : '') + '</div></div>' +
        '<div class="row mt-3"><a class="btn btn-primary btn-sm" href="#/mock/result">' + icon('list', 15) + ' Review the paper</a>' +
        '<a class="btn btn-outline btn-sm" href="#/progress">' + icon('progress', 15) + ' Progress &amp; mistakes</a></div></div>';
    } else {
      html += '<div class="card"><div class="empty" style="padding:22px 12px"><span class="card-icon gold">' + icon('trophy', 24) + '</span>' +
        '<h3>No mock attempt yet</h3><p>Your first full mock is a diagnostic: it shows exactly where you stand against the 60% pass mark, subject by subject.</p>' +
        '<button class="btn btn-primary btn-sm" type="button" data-start-full>' + icon('play', 15) + ' Take the diagnostic mock</button></div></div>';
    }
    html += '</div>';

    /* Subject mocks */
    html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('target', 22) + ' Subject mocks</h2>' +
      '<p class="section-sub">Focused papers using the same question share as the full mock. One minute per question, same 60% pass mark.</p></div></div>' +
      '<div class="subject-grid">' + AEC.subjects.map(function (sub) {
        var n = bp.mockQuestions[sub.key] || 10, col = AEC.subjectColor(sub.key);
        var best = null;
        s.mockHistory.forEach(function (h) { if (h.mode === 'subject' && h.subject === sub.key && (best === null || h.pct > best)) best = h.pct; });
        return '<div class="subject-card" style="--subj:' + col + '">' +
          '<div class="subject-card-top"><span class="subject-icon" style="color:' + col + '">' + icon(sub.icon || 'book', 21) + '</span>' +
          '<span class="chip chip-gold">' + sub.marks + ' official marks</span></div>' +
          '<h3>' + esc(sub.name) + '</h3>' +
          '<p class="subj-meta">' + n + ' questions · ' + n + ' minutes' + (best === null ? '' : ' · best ' + best + '%') + '</p>' +
          '<p class="subj-blurb">' + esc(sub.blurb) + '</p>' +
          '<button class="btn btn-soft btn-sm btn-block" type="button" data-start-subject="' + sub.key + '">' + icon('play', 15) + ' Start ' + esc(sub.name) + ' mock</button></div>';
      }).join('') + '</div></section>';

    /* History */
    if (s.mockHistory.length) {
      html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('calendar', 22) + ' Mock history</h2>' +
        '<p class="section-sub">' + s.mockHistory.length + ' attempt' + (s.mockHistory.length === 1 ? '' : 's') + ' saved in this browser. Aim for a steady upward line above 60%.</p></div></div>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Paper</th><th class="num">Score</th><th class="num">Percent</th><th>Result</th><th class="num">Time used</th></tr></thead><tbody>' +
        s.mockHistory.slice(0, 12).map(function (h) {
          return '<tr><td>' + AEC.fmtDate(h.at) + '</td><td>' + esc(h.mode === 'full' ? 'Full mock' : AEC.subjectName(h.subject) + ' mock') + '</td>' +
            '<td class="num">' + h.correct + ' / ' + h.total + '</td><td class="num"><strong>' + h.pct + '%</strong></td>' +
            '<td><span class="chip ' + (h.pass ? 'badge-pass' : 'badge-fail') + '">' + (h.pass ? 'Pass' : 'Below 60%') + '</span></td>' +
            '<td class="num">' + AEC.fmtClock(h.usedSec || 0, true) + '</td></tr>';
        }).join('') + '</tbody></table></div></section>';
    }

    root.innerHTML = html;
    root.onclick = function (e) {
      if (e.target.closest('[data-start-full]')) { startFullMock(); return; }
      var sb = e.target.closest('[data-start-subject]');
      if (sb) { startSubjectMock(sb.dataset.startSubject); return; }
      if (e.target.closest('[data-discard-draft]')) {
        AEC.confirm({
          title: 'Discard the unfinished mock?', message: 'Its answers, flags and remaining time will be deleted. This cannot be undone.',
          confirmLabel: 'Discard mock', danger: true,
          onConfirm: function () { AEC.state.mockDraft = null; AEC.save(); AEC.toast('Draft discarded'); renderMockHome(root); }
        });
      }
    };
  }

  /* ================================== MOCK RESULT ================================== */

  function renderMockResult(root) {
    AEC.setPage('Mock result', 'Mock Exam');
    var m = AEC.state.lastMock;
    if (!m) {
      root.innerHTML = emptyCard('No result to show yet', 'Take a full mock or a subject mock and your scorecard will appear here.', '#/mock', 'Go to Mock Exam', 'mock');
      return;
    }
    var pass = !!m.pass;
    var title = m.mode === 'full' ? 'Full mock exam' : AEC.subjectName(m.subject) + ' mock';
    var wrongIds = [];
    (m.ids || []).forEach(function (id, i) {
      var q = AEC.qById[id]; if (!q) return;
      if (m.picks[i] !== null && m.picks[i] !== undefined && m.picks[i] !== q.a) wrongIds.push(id);
    });
    var bySub = (m.bySubject || []).filter(function (b) { return b.total > 0; });
    var weakest = bySub.slice().sort(function (a, b) { return (a.correct / a.total) - (b.correct / b.total); })[0];
    var passLine = pass
      ? 'You cleared the ' + (m.passPct || 60) + '% practice pass mark. Keep the margin comfortable — the real screening is competitive.'
      : 'You are ' + Math.max(0, Math.ceil((m.passPct || 60) / 100 * m.total) - m.correct) + ' correct answer' + (Math.ceil((m.passPct || 60) / 100 * m.total) - m.correct === 1 ? '' : 's') + ' short of the ' + (m.passPct || 60) + '% pass mark. Review, then retry the wrong answers.';

    var html = '<div class="quiz-wrap" style="max-width:980px">' +
      '<div class="card result-hero">' + ringHtml(m.pct, !pass) +
      '<div><span class="eyebrow">' + icon('mock', 15) + ' Scorecard · ' + esc(title) + '</span>' +
      '<h2 class="result-title" style="margin-top:6px">' + (pass ? 'Pass mark cleared' : 'Not at the pass mark yet') + '</h2>' +
      '<p class="result-sub">' + esc(passLine) + '</p>' +
      '<div class="result-stats">' +
        '<span class="result-pill ' + (pass ? 'badge-pass' : 'badge-fail') + '">' + icon(pass ? 'check' : 'alert', 14) + ' ' + m.correct + ' / ' + m.total + ' correct</span>' +
        '<span class="result-pill chip">' + icon('x', 14) + ' ' + m.wrong + ' wrong</span>' +
        '<span class="result-pill chip">' + icon('clock', 14) + ' ' + m.skipped + ' blank</span>' +
        '<span class="result-pill chip">' + icon('clock', 14) + ' Used ' + AEC.fmtClock(m.usedSec || 0, true) + ' of ' + m.minutes + ':00</span>' +
        (m.auto ? '<span class="result-pill badge-fail">Auto-submitted at time-up</span>' : '') + '</div>' +
      '<div class="row mt-3">' +
        (wrongIds.length ? '<button class="btn btn-primary" type="button" id="mr-retry">' + icon('refresh', 16) + ' Retry the ' + wrongIds.length + ' wrong</button>' : '') +
        (weakest && !pass ? '<a class="btn btn-outline" href="#/practice?subject=' + weakest.key + '">' + icon('target', 16) + ' Drill ' + esc(weakest.name) + '</a>' : '') +
        '<button class="btn btn-outline" type="button" id="mr-new">' + icon('mock', 16) + ' New full mock</button>' +
        '<a class="btn btn-ghost" href="#/mock">Mock Exam</a></div>' +
      '</div></div>';

    /* Subject breakdown */
    html += '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('layers', 20) + ' Subject breakdown</h2>' +
      '<p class="card-sub">' + (m.mode === 'full' ? 'Questions, accuracy and the share of marks lost in each paper.' : 'This was a single-subject mock.') + '</p></div></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Subject</th><th class="num">Correct</th><th class="num">Questions</th><th>Accuracy</th><th class="num">Status</th></tr></thead><tbody>' +
      bySub.map(function (b) {
        var acc = pctSafe(b.correct, b.total);
        return '<tr><td><span class="mastery-name"><span class="dot" style="background:' + AEC.subjectColor(b.key) + '"></span><span>' + esc(b.name) + '</span></span></td>' +
          '<td class="num">' + b.correct + '</td><td class="num">' + b.total + '</td>' +
          '<td style="min-width:130px"><div class="row nowrap" style="gap:8px"><div class="bar bar-thin" style="flex:1"><i class="' + (acc < 50 ? 'bar-red' : '') + '" style="width:' + acc + '%;' + (acc < 60 ? 'background:linear-gradient(90deg,#c98a26,var(--gold-400))' : '') + '"></i></div><span class="xs strong" style="width:34px;text-align:right">' + acc + '%</span></div></td>' +
          '<td class="num">' + (acc >= 60 ? '<span class="chip badge-pass">OK</span>' : '<span class="chip badge-fail">Focus</span>') + '</td></tr>';
      }).join('') + '</tbody></table></div>' +
      '<p class="xs muted mt-2">Note: the full mock scores one mark per question, mirroring the official subject shares; a subject mini-set is scored out of its own total. Use the breakdown to spot weak papers, not to predict your final score.</p></div>';

    /* Review */
    html += '<div class="section-head"><div><h2 class="section-title" style="font-size:1.2rem">' + icon('list', 20) + ' Review all ' + m.ids.length + ' questions</h2>' +
      '<p class="section-sub">Open any question to see the correct option, your choice, the explanation and the reference.</p></div>' +
      '<div class="row"><button class="btn btn-outline btn-sm" type="button" data-toggle-review="wrong">Show only wrong</button>' +
      '<button class="btn btn-outline btn-sm" type="button" data-toggle-review="all">Show all</button></div></div>' +
      '<div class="review-list" id="mock-review">' + m.ids.map(function (id, i) {
        var q = AEC.qById[id]; if (!q) return '';
        var pick = m.picks[i];
        return reviewItemHtml(q, pick, i);
      }).join('') + '</div></div>';

    root.innerHTML = html;

    root.onclick = function (e) {
      if (e.target.closest('#mr-retry')) { AEC.startPracticeWithIds(wrongIds, 'Mock corrections · ' + title); return; }
      if (e.target.closest('#mr-new')) { startFullMock(); return; }
      var tg = e.target.closest('[data-toggle-review]');
      if (tg) {
        var onlyWrong = tg.dataset.toggleReview === 'wrong';
        root.querySelectorAll('#mock-review .review-item').forEach(function (el) {
          el.style.display = onlyWrong && el.dataset.result === 'ok' ? 'none' : '';
        });
        root.querySelectorAll('[data-toggle-review]').forEach(function (b) { b.classList.toggle('btn-soft', b === tg); });
      }
    };
  }

  /* ================================== MOCK ROUTE ================================== */

  AEC.views.mock = function (root, rest) {
    root.onchange = null;
    if (rest[0] === 'run') return renderMockRun(root);
    if (rest[0] === 'result') return renderMockResult(root);
    return renderMockHome(root);
  };

  /* ================================== PUBLIC ROUTE ================================== */

  AEC.views.practice = function (root, rest, query) {
    root.onchange = null;
    if (rest[0] === 'run') return renderPracticeRun(root);
    if (rest[0] === 'q') {
      if (rest[1] && AEC.qById[rest[1]]) return renderSpotlight(root, rest[1]);
      AEC.setPage('Question not found', 'MCQ Practice');
      root.innerHTML = emptyCard('That question is not in the bank', 'The link may be out of date. Search for a topic instead, or set up a new practice session.', '#/practice', 'Back to practice', 'target');
      return;
    }
    if (query && query.subject && AEC.subjectByKey[query.subject]) {
      setupPrefs.scope = 'subject'; setupPrefs.subject = query.subject; setupPrefs.topic = 'any';
    }
    if (query && query.scope === 'mistakes') { setupPrefs.scope = 'mistakes'; setupPrefs.subject = 'any'; setupPrefs.topic = 'any'; }
    if (query && query.scope === 'bookmarks') { setupPrefs.scope = 'bookmarks'; setupPrefs.subject = 'any'; setupPrefs.topic = 'any'; }
    if (query && query.scope === 'high-yield') { setupPrefs.scope = 'high-yield'; setupPrefs.subject = 'any'; setupPrefs.topic = 'any'; }
    renderSetup(root);
  };

}());
