/* AEC Prep — core views: Dashboard, Exam Brief, Learn (notes, tracker, final revision). */
(function () {
  'use strict';

  var AEC = window.AEC;
  var icon = AEC.icon, esc = AEC.esc, inline = AEC.inline;

  /* ------------------------------ shared stats helpers ------------------------------ */

  function subjectStats() {
    var st = AEC.state.qstats, out = {};
    AEC.subjects.forEach(function (sub) {
      var qs = AEC.questionsOf(sub.key);
      var seen = 0, correct = 0, wrong = 0;
      qs.forEach(function (q) {
        var r = st[q.id];
        if (r && r.seen > 0) { seen++; correct += r.correct || 0; wrong += r.wrong || 0; }
      });
      var att = correct + wrong;
      out[sub.key] = {
        key: sub.key, name: sub.name, marks: sub.marks, total: qs.length,
        seen: seen, correct: correct, wrong: wrong, attempts: att,
        acc: att ? Math.round((correct / att) * 100) : null,
        coverage: qs.length ? Math.round((seen / qs.length) * 100) : 0
      };
    });
    return out;
  }

  function overallStats() {
    var st = AEC.state.qstats, seen = 0, correct = 0, wrong = 0;
    AEC.subjects.forEach(function (sub) {
      AEC.questionsOf(sub.key).forEach(function (q) {
        var r = st[q.id];
        if (r && r.seen > 0) { seen++; correct += r.correct || 0; wrong += r.wrong || 0; }
      });
    });
    var att = correct + wrong;
    return {
      seen: seen, total: AEC.questions.length, correct: correct, wrong: wrong, attempts: att,
      acc: att ? Math.round((correct / att) * 100) : null,
      coverage: AEC.questions.length ? Math.round((seen / AEC.questions.length) * 100) : 0
    };
  }

  function applyStatus() {
    var meta = AEC.exam.meta || {};
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(meta.lastDateIso || '');
    var last = m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
    var now = new Date();
    var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    var daysLeft = last ? Math.round((last - today) / 86400000) : null;
    return { last: last, daysLeft: daysLeft, open: daysLeft !== null && daysLeft >= 0 };
  }

  function statusChipClass(status) {
    var s = String(status || '').toLowerCase();
    if (s.indexOf('await') !== -1) return 'chip-gold';
    if (s.indexOf('pending') !== -1) return 'chip-blue';
    if (s.indexOf('force') !== -1 || s.indexOf('done') !== -1) return 'chip-green';
    if (s.indexOf('rolling') !== -1) return 'chip';
    return 'chip';
  }

  function noneBadge(text) { return '<span class="muted">' + esc(text) + '</span>'; }

  /* ---------------------------------- DASHBOARD ---------------------------------- */

  AEC.views.dashboard = function (root) {
    AEC.setPage('Dashboard', 'Study studio');
    var s = AEC.state, E = AEC.exam, meta = E.meta || {};
    var ss = subjectStats();
    var ov = overallStats();
    var status = applyStatus();
    var hour = new Date().getHours();
    var greet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    var name = (s.profile.name || '').trim() || 'Aspirant';
    var goal = s.profile.dailyGoal || 20;
    var today = AEC.todayCount();

    var lastDateText = meta.lastDate || '31 December 2026';
    var deadlineSub;
    if (status.daysLeft === null) deadlineSub = 'Apply online via jobs.ecp.gov.pk';
    else if (status.daysLeft > 1) deadlineSub = AEC.plural(status.daysLeft, 'day') + ' left to apply online';
    else if (status.daysLeft === 1) deadlineSub = '1 day left to apply online';
    else if (status.daysLeft === 0) deadlineSub = 'Applications close today';
    else deadlineSub = 'Applications closed — test notice awaited';

    var bestMock = s.mockHistory.length ? Math.max.apply(null, s.mockHistory.map(function (m) { return m.pct || 0; })) : null;
    var attemptsStr = ov.attempts ? (ov.correct + ' correct of ' + ov.attempts + ' answers') : 'Answer questions to see your accuracy';
    var goalPct = Math.min(100, Math.round((today / goal) * 100));

    var html = '';

    /* Hero */
    html += '<section class="hero">' +
      '<div class="hero-top"><span class="hero-kicker"><span class="side-status-dot"></span>' + esc(meta.cycle || '2026 recruitment cycle') + ' · ' + esc(meta.statusShort || 'Test notice awaited') + '</span>' +
      '<span class="hero-credit">Created by <strong>Mr. CHACHAR</strong></span></div>' +
      '<h2 class="hero-title">' + greet + ', <em>' + esc(name) + '</em>.</h2>' +
      '<p class="hero-lead">You are preparing for the Election Commission of Pakistan’s <strong>Assistant Election Commissioner (BS-17)</strong> recruitment. The 2026 test notice is still awaited, so master the latest official blueprint — 100 marks of MCQs, a 1,500-word essay and an interview board.</p>' +
      '<div class="hero-actions">' +
        '<a class="btn btn-gold btn-lg" href="#/mock">' + icon('mock', 18) + ' Start a full mock</a>' +
        '<button class="btn btn-outline btn-lg" type="button" id="dash-quick10">' + icon('zap', 18) + ' Quick 10 practice</button>' +
        '<a class="btn btn-outline btn-lg" href="#/brief">' + icon('brief', 18) + ' Read the exam brief</a>' +
      '</div>' +
      '<div class="hero-facts">' +
        '<div class="hero-fact"><b>14 posts</b><span>Balochistan domicile quota</span><small>Open Merit 12 · Female 1 · Non-Muslim 1</small></div>' +
        '<div class="hero-fact"><b>' + esc(lastDateText) + '</b><span>Last date to apply online</span><small>' + esc(deadlineSub) + '</small></div>' +
        '<div class="hero-fact"><b>100 marks · 60%</b><span>MCQ screening test</span><small>8 subjects; Constitution + Elections Act = 35</small></div>' +
        '<div class="hero-fact"><b>1,500 words</b><span>English essay · 2 hours</span><small>50% to qualify · 10 topics</small></div>' +
      '</div>' +
    '</section>';

    if (status.daysLeft !== null && status.daysLeft >= 0) {
      html += '<div class="callout callout-gold">' + icon('calendar', 20) + '<div><span class="callout-title">' +
        (status.daysLeft === 0 ? 'Applications close today' : AEC.plural(status.daysLeft, 'day') + ' left to apply online') +
        ' (' + esc(lastDateText) + ')</span>Apply through the ECP Online Recruitment System only — hand-delivered applications are not entertained. ' +
        '<a href="' + esc(meta.portalUrl || '#/brief') + '" target="_blank" rel="noopener">Open the official job page ' + icon('external', 14) + '</a></div></div>';
    }

    /* Stat cards */
    html += '<section class="grid g4">' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Accuracy</span><span class="stat-icon">' + icon('target', 18) + '</span></div>' +
        '<div class="stat-value">' + (ov.acc === null ? '—' : ov.acc + '%') + '</div><div class="stat-sub">' + esc(attemptsStr) + '</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Question bank</span><span class="stat-icon gold">' + icon('layers', 18) + '</span></div>' +
        '<div class="stat-value">' + ov.seen + ' <small>/ ' + ov.total + '</small></div>' +
        '<div class="bar bar-thin bar-gold"><i style="width:' + ov.coverage + '%"></i></div>' +
        '<div class="stat-sub">' + ov.coverage + '% of questions seen at least once</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Mock exams</span><span class="stat-icon">' + icon('mock', 18) + '</span></div>' +
        '<div class="stat-value">' + s.mockHistory.length + '</div><div class="stat-sub">' +
        (bestMock === null ? 'No mock yet — take a diagnostic' : 'Best score ' + bestMock + '% · pass is 60%') + '</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Today’s goal</span><span class="stat-icon gold">' + icon('zap', 18) + '</span></div>' +
        '<div class="stat-value">' + today + ' <small>/ ' + goal + '</small></div>' +
        '<div class="bar bar-thin"><i style="width:' + goalPct + '%"></i></div>' +
        '<div class="stat-sub">Questions & tasks logged today</div></div>' +
    '</section>';

    /* Next steps + updates */
    var hasDraft = !!(s.essay.draft && s.essay.draft.text && s.essay.draft.text.trim());
    var steps = [
      { done: !!s.seen.brief, title: 'Read the Exam Brief', desc: 'Eligibility, the 2026 vacancy, the official syllabus and how the selection stages fit together.', href: '#/brief', cta: 'Open brief' },
      { done: s.mockHistory.length > 0, title: 'Sit a diagnostic mock', desc: '100 questions in 100 minutes across all eight subjects. 60% is the practice pass mark.', href: '#/mock', cta: s.mockHistory.length ? 'Another mock' : 'Go to Mock Exam' },
      { done: ov.attempts >= 20, title: 'Answer your first 20 practice MCQs', desc: 'Instant explanations and references. Wrong answers join your mistake bank automatically.', href: '#/practice', cta: 'Practise now', prog: Math.min(20, ov.attempts) + ' / 20 answered' },
      { done: s.essay.history.length > 0 || hasDraft, title: 'Plan or write one essay', desc: 'Study a topic outline, then draft 1,500 words against the two-hour clock.', href: '#/essay', cta: 'Open Essay Lab' },
      { done: s.interview.sets.length > 0, title: 'Rehearse an interview set', desc: 'Answer eight board-style questions aloud, then self-score against the score guide.', href: '#/interview/sets', cta: 'Start a mock board' }
    ];

    html += '<section class="grid g2" style="grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr)">';
    html += '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('compass', 22) + ' Your next steps</h2>' +
      '<p class="card-sub">A short route through the whole preparation — tick them off as you go.</p></div></div>';
    steps.forEach(function (st) {
      html += '<div class="step-row' + (st.done ? ' is-done' : '') + '">' +
        '<span class="step-dot">' + icon(st.done ? 'check' : 'arrow-right', 14) + '</span>' +
        '<div style="min-width:0;flex:1"><h4>' + esc(st.title) + '</h4><p>' + esc(st.desc) + '</p>' +
        (st.prog ? '<p class="xs strong" style="color:var(--gold-700)">' + esc(st.prog) + '</p>' : '') + '</div>' +
        '<a class="btn ' + (st.done ? 'btn-outline' : 'btn-soft') + ' btn-sm step-act" href="' + st.href + '">' + esc(st.cta) + '</a>' +
      '</div>';
    });
    html += '</div>';

    html += '<div class="card card-emerald"><div class="card-head"><div><h2 class="card-title" style="color:#fdf8ea">' + icon('alert', 22) + ' 2026 cycle — what to watch</h2>' +
      '<p class="card-sub" style="color:rgba(239,232,214,.72)">Checked ' + esc(meta.checkedOn || '26 December 2026') + '. Official sources only.</p></div></div>';
    (E.updatesWatch || []).slice(0, 3).forEach(function (u) {
      html += '<div style="padding:11px 0;border-bottom:1px solid rgba(232,204,138,.16)">' +
        '<div class="row between" style="gap:8px;align-items:flex-start"><strong style="font-family:var(--font-display);font-size:.98rem;color:#fbf5e6">' + esc(u.title) + '</strong>' +
        '<span class="chip ' + statusChipClass(u.status) + '" style="flex:none">' + esc(u.status) + '</span></div>' +
        '<p class="small clamp-3" style="color:rgba(239,232,214,.8);margin-top:4px">' + esc(u.detail) + '</p></div>';
    });
    html += '<div class="row between mt-2"><a href="#/brief?s=updates" style="color:var(--gold-300);font-weight:600;font-size:.86rem">All updates &amp; watch list ' + icon('arrow-right', 15) + '</a>' +
      '<a href="#/brief?s=sources" style="color:var(--gold-300);font-weight:600;font-size:.86rem">Sources</a></div></div>';
    html += '</section>';

    /* Syllabus blueprint & mastery */
    html += '<section class="card"><div class="card-head"><div><h2 class="card-title">' + icon('layers', 22) + ' Syllabus blueprint &amp; your mastery</h2>' +
      '<p class="card-sub">Official 2025 subject marks (latest published) mapped to the practice bank. Topic-level splits are practice design.</p></div>' +
      '<a class="btn btn-outline btn-sm" href="#/learn">Open notes ' + icon('arrow-right', 15) + '</a></div>';
    html += '<div class="weight-strip" aria-hidden="true">' + AEC.subjects.map(function (sub) {
      return '<span style="width:' + sub.marks + '%;background:' + AEC.subjectColor(sub.key) + '" title="' + esc(sub.name + ' — ' + sub.marks + ' marks') + '"></span>';
    }).join('') + '</div>';
    html += '<div class="mt-3">';
    AEC.subjects.forEach(function (sub) {
      var r = ss[sub.key], col = AEC.subjectColor(sub.key);
      html += '<div class="subj-row">' +
        '<div class="sr-name"><a class="mastery-name" href="#/learn/' + sub.key + '" style="text-decoration:none"><span class="dot" style="background:' + col + '"></span><span>' + esc(sub.name) + '</span></a></div>' +
        '<div class="sr-bar"><div class="bar bar-thin"><i style="width:' + r.coverage + '%;background:' + col + '"></i></div></div>' +
        '<div class="sr-stats">' + sub.marks + ' marks · ' + r.seen + '/' + r.total + ' seen' + (r.acc === null ? '' : ' · ' + r.acc + '% acc') + '</div>' +
        '<div class="sr-act"><a class="btn btn-soft btn-sm" href="#/practice?subject=' + sub.key + '">Practice</a></div>' +
      '</div>';
    });
    html += '</div></section>';

    root.innerHTML = html;

    var q10 = root.querySelector('#dash-quick10');
    if (q10) q10.addEventListener('click', function () {
      if (typeof AEC.startQuickPractice === 'function') AEC.startQuickPractice(10);
      else AEC.go('#/practice');
    });
  };

  /* ----------------------------------- EXAM BRIEF ----------------------------------- */

  AEC.views.brief = function (root, rest, query) {
    AEC.setPage('Exam Brief', 'Official 2026 vacancy & latest syllabus');
    var E = AEC.exam, meta = E.meta || {}, syl = E.syllabus || {};
    var status = applyStatus();
    var tabs = [
      ['snapshot', 'Snapshot'], ['eligibility', 'Eligibility & apply'], ['syllabus', 'Syllabus & marks'],
      ['process', 'Selection process'], ['timeline', 'Timeline'], ['updates', 'What to watch'],
      ['official', 'Official vs practice'], ['sources', 'Sources & PDFs']
    ];

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('brief', 15) + ' Exam Brief</span>' +
      '<h2>The 2026 AEC vacancy, in official terms</h2>' +
      '<p class="lead">Everything on this page is taken from ECP’s 2026 job advertisement and the latest published AEC notices (2025 cycle). Where ECP has not yet announced something for 2026, this page says so plainly.</p></div>' +
      '<div class="row"><span class="chip chip-gold">' + icon('clock', 13) + ' Checked ' + esc(meta.checkedOn || '26 December 2026') + '</span></div></div>';

    html += '<nav class="tabs" aria-label="Exam Brief sections">' + tabs.map(function (t) {
      return '<a class="tab" href="#/brief?s=' + t[0] + '">' + esc(t[1]) + '</a>';
    }).join('') + '</nav>';

    /* ---- Snapshot ---- */
    html += '<section id="sec-snapshot" class="stack-lg">';
    html += '<div class="callout callout-gold">' + icon('info', 20) + '<div><span class="callout-title">' + esc(meta.cycle || '2026 cycle') + ' — status as of ' + esc(meta.checkedOn || '26 December 2026') + '</span>' + esc(meta.statusLong) + '</div></div>';

    var quota = [['Open Merit', 12], ['Female', 1], ['Non-Muslim (Minority)', 1]];
    html += '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('brief', 22) + ' Official vacancy at a glance</h2>' +
      '<p class="card-sub">Job ID ' + esc(meta.jobId) + ' · advertised ' + esc(meta.advertisementDate) + ' · ' + esc(meta.advertisementRef) + '</p></div>' +
      '<span class="chip ' + (status.open ? 'chip-green' : 'chip') + '">' + (status.open ? 'Applications open' : 'Applications closed') + '</span></div>';
    html += '<div class="snap-grid">' + (E.quickFacts || []).map(function (f) {
      return '<div class="snap-item"><small>' + esc(f.label) + '</small><b>' + esc(f.value) + '</b><span>' + esc(f.sub) + '</span></div>';
    }).join('') + '</div>';
    html += '<div class="grid g2 mt-3">' +
      '<div><h3 class="card-title" style="font-size:1rem;margin-bottom:8px">' + icon('users', 18) + ' Quota seats (domicile: Balochistan)</h3>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Quota</th><th class="num">Posts</th></tr></thead><tbody>' +
      quota.map(function (q) { return '<tr><td>' + esc(q[0]) + '</td><td class="num">' + q[1] + '</td></tr>'; }).join('') +
      '<tr><td class="strong">Total</td><td class="num strong">14</td></tr></tbody></table></div>' +
      '<p class="xs muted mt-1">Place of posting: anywhere in Pakistan. The quota determines who may apply; it does not limit where you may be posted.</p></div>' +
      '<div><h3 class="card-title" style="font-size:1rem;margin-bottom:8px">' + icon('external', 18) + ' Official links</h3>' +
      '<div class="stack-sm">' +
      '<a class="btn btn-primary" href="' + esc(meta.portalUrl) + '" target="_blank" rel="noopener">' + icon('external', 16) + ' ECP Online Recruitment — job page</a>' +
      '<a class="btn btn-outline" href="' + esc(meta.syllabusPageUrl) + '" target="_blank" rel="noopener">' + icon('book', 16) + ' ECP syllabus page for AEC</a>' +
      '</div>' +
      '<div class="callout callout-info mt-2">' + icon('info', 18) + '<div>External links need an internet connection. The full official PDFs are archived inside this app — open them from <a href="#/brief?s=sources">Sources &amp; PDFs</a>.</div></div>' +
      '</div>' +
    '</div></div>';
    html += '</section>';

    /* ---- Eligibility ---- */
    html += '<section id="sec-eligibility" class="stack">';
    html += '<div class="section-head"><div><h2 class="section-title">' + icon('shield', 22) + ' Eligibility &amp; how to apply</h2>' +
      '<p class="section-sub">You need ONE of the following qualifications, plus the age and domicile conditions in the advertisement.</p></div></div>';
    html += '<div class="grid g3">' + (E.eligibility || []).map(function (e, i) {
      return '<div class="card"><div class="card-icon gold" style="margin-bottom:12px">' + icon(i === 0 ? 'star' : i === 1 ? 'scale' : 'brief', 20) + '</div>' +
        '<h3 class="card-title" style="font-size:1.04rem">' + esc(e.title) + '</h3>' +
        '<p class="small" style="margin-top:7px;line-height:1.6">' + esc(e.detail) + '</p>' +
        '<p class="xs muted" style="margin-top:10px">' + icon('brief', 12) + ' ' + esc(e.source) + '</p></div>';
    }).join('') + '</div>';

    html += '<div class="card"><h2 class="card-title">' + icon('list', 22) + ' How to apply — official instructions</h2>' +
      '<ul class="stack-sm" style="margin-top:10px;padding-left:1.15rem;list-style:disc">' + (E.applicationNotes || []).map(function (n) {
        return '<li class="small" style="line-height:1.6">' + esc(n) + '</li>';
      }).join('') + '</ul>' +
      '<div class="callout callout-gold mt-2">' + icon('info', 18) + '<div><strong>Documents:</strong> if shortlisted, you must produce proof of your degree and other documents at the interview. Keep originals and attested copies ready, and make sure your online application matches them exactly.</div></div></div>';

    html += '<div><div class="section-head"><div><h2 class="section-title">' + icon('info', 22) + ' Common eligibility questions</h2></div></div>' +
      (E.areYouEligible || []).map(function (f) {
        return '<details class="faq"><summary>' + esc(f.q) + '</summary><div class="faq-body">' + esc(f.a) + '</div></details>';
      }).join('') + '</div>';
    html += '</section>';

    /* ---- Syllabus ---- */
    var bankCounts = {};
    AEC.questions.forEach(function (q) { bankCounts[q.subject] = (bankCounts[q.subject] || 0) + 1; });
    var bp = E.practiceBlueprint || {};
    html += '<section id="sec-syllabus" class="stack">';
    html += '<div class="callout callout-gold">' + icon('info', 20) + '<div><span class="callout-title">' + esc(syl.label || 'Official AEC syllabus (2025)') + '</span>' + esc(syl.caveat || '') + '</div></div>';
    html += '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('scale', 22) + ' Official subject-wise marks</h2>' +
      '<p class="card-sub">The latest published official syllabus. ' + esc(syl.passing || 'Passing marks: 60%.') + '</p></div>' +
      '<div class="row"><span class="chip chip-green">Total ' + (syl.total || 100) + ' marks</span><span class="chip chip-gold">Pass 60%</span><span class="chip">8 subjects</span></div></div>';
    html += '<div class="table-wrap"><table class="table"><thead><tr><th>Subject</th><th>What it covers</th><th class="num">Marks</th><th>Weight</th><th class="num">Practice bank</th><th></th></tr></thead><tbody>';
    html += (syl.subjects || []).map(function (sub) {
      var col = AEC.subjectColor(sub.key);
      return '<tr>' +
        '<td><span class="mastery-name"><span class="dot" style="background:' + col + '"></span><span style="font-weight:600">' + esc(sub.name) + '</span></span></td>' +
        '<td class="small muted">' + esc(sub.blurb) + '</td>' +
        '<td class="num"><strong>' + sub.marks + '</strong></td>' +
        '<td style="min-width:90px"><div class="bar bar-thin"><i style="width:' + sub.marks + '%;background:' + col + '"></i></div></td>' +
        '<td class="num">' + (bankCounts[sub.key] || 0) + ' MCQs</td>' +
        '<td class="num"><a class="btn btn-soft btn-sm" href="#/learn/' + sub.key + '">Notes</a></td>' +
      '</tr>';
    }).join('');
    html += '</tbody></table></div>';
    html += '<div class="note-strip mt-2">' + icon('clock', 16) + '<span>' + esc(syl.paperDurationNote || 'The syllabus does not state a test duration.') + '</span></div></div>';

    html += '<div class="grid g2">';
    html += '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('essay', 22) + ' ' + esc((E.essayExam && E.essayExam.title) || 'English Essay Writing Examination') + '</h2>' +
      '<p class="card-sub">' + esc((E.essayExam && E.essayExam.source) || '') + '</p></div><span class="chip chip-gold">Second phase</span></div>' +
      '<ul class="stack-sm" style="padding-left:1.15rem;list-style:disc">' + ((E.essayExam && E.essayExam.rules) || []).map(function (r) {
        return '<li class="small" style="line-height:1.55">' + esc(r) + '</li>';
      }).join('') + '</ul>' +
      '<div class="row mt-2"><a class="btn btn-soft btn-sm" href="#/essay">Open Essay Lab ' + icon('arrow-right', 14) + '</a><a class="btn btn-outline btn-sm" href="#/essay/write">Start a timed draft</a></div></div>';

    html += '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('mock', 22) + ' How full mocks are built in this app</h2>' +
      '<p class="card-sub">A practice blueprint that mirrors the official mark distribution.</p></div><span class="chip">Practice design</span></div>' +
      '<div class="table-wrap"><table class="table"><thead><tr><th>Subject</th><th class="num">Official marks</th><th class="num">Mock questions</th><th class="num">Minutes (practice)</th></tr></thead><tbody>' +
      (syl.subjects || []).map(function (sub) {
        return '<tr><td>' + esc(sub.name) + '</td><td class="num">' + sub.marks + '</td><td class="num"><strong>' + ((bp.mockQuestions || {})[sub.key] || 0) + '</strong></td><td class="num">' + ((bp.mockQuestions || {})[sub.key] || 0) + '</td></tr>';
      }).join('') +
      '<tr><td class="strong">Total</td><td class="num strong">100</td><td class="num strong">100</td><td class="num strong">' + (bp.mockMinutes || 100) + '</td></tr>' +
      '</tbody></table></div>' +
      '<p class="xs muted mt-2">' + esc(bp.note || '') + '</p>' +
      '<div class="row mt-2"><a class="btn btn-primary btn-sm" href="#/mock">Open Mock Exam ' + icon('arrow-right', 14) + '</a></div></div>';
    html += '</div></section>';

    /* ---- Selection process ---- */
    html += '<section id="sec-process" class="stack">';
    html += '<div class="section-head"><div><h2 class="section-title">' + icon('layers', 22) + ' Selection process — stage by stage</h2>' +
      '<p class="section-sub">' + esc((E.selectionProcess && E.selectionProcess.officialStatus) || '') + '</p></div></div>';
    html += '<div class="stack-sm">' + ((E.selectionProcess && E.selectionProcess.stages) || []).map(function (st) {
      return '<div class="card card-pad-sm stage-card"><span class="stage-num">' + st.step + '</span>' +
        '<div class="stage-body"><div class="row between" style="align-items:flex-start"><h3>' + esc(st.title) + '</h3>' +
        '<span class="chip ' + (st.step <= 2 ? 'chip-green' : 'chip-gold') + '">' + (st.step <= 2 ? 'Stage ' + st.step : '2025-cycle rule') + '</span></div>' +
        '<p>' + esc(st.detail) + '</p><span class="stage-basis">' + icon('brief', 13) + ' Basis: ' + esc(st.basis) + '</span></div></div>';
    }).join('') + '</div>';

    html += '<div class="card card-gold"><div class="card-head"><div><h2 class="card-title">' + icon('brief', 22) + ' ' + esc((E.publicNotice2025 && E.publicNotice2025.title) || 'Public notice') + '</h2>' +
      '<p class="card-sub">The clearest official statement of how shortlisting worked in the last cycle.</p></div><span class="chip chip-gold">Official</span></div>' +
      '<ul class="stack-sm" style="padding-left:1.15rem;list-style:disc">' + ((E.publicNotice2025 && E.publicNotice2025.points) || []).map(function (p) {
        return '<li class="small" style="line-height:1.6">' + esc(p) + '</li>';
      }).join('') + '</ul>' +
      '<div class="row mt-3"><a class="btn btn-outline btn-sm" href="reference/AEC_Public_Notice_2025-12-11.pdf" target="_blank" rel="noopener">' + icon('brief', 15) + ' Open the public notice PDF</a></div></div>';
    html += '</section>';

    /* ---- Timeline ---- */
    html += '<section id="sec-timeline" class="stack">';
    html += '<div class="section-head"><div><h2 class="section-title">' + icon('calendar', 22) + ' Timeline — 2025 cycle and the 2026 cycle so far</h2>' +
      '<p class="section-sub">Awaited milestones stay marked as awaited until ECP publishes them.</p></div></div>';
    html += '<div class="card"><div class="timeline">' + (E.timeline || []).map(function (t) {
      var cls = t.date === 'Awaited' ? 'is-future' : (t.cycle === '2026' ? 'is-2026' : 'is-2025');
      return '<div class="tl-item ' + cls + '"><span class="tl-dot"></span>' +
        '<div class="tl-date"><span>' + esc(t.date) + '</span><span class="chip chip-plain">' + esc(t.cycle || '') + ' cycle</span>' + (t.official ? '<span class="chip chip-green">Official</span>' : '') + '</div>' +
        '<div class="tl-title">' + esc(t.title) + '</div><div class="tl-detail">' + esc(t.detail) + '</div></div>';
    }).join('') + '</div></div></section>';

    /* ---- Updates ---- */
    html += '<section id="sec-updates" class="stack">';
    html += '<div class="section-head"><div><h2 class="section-title">' + icon('alert', 22) + ' What to watch — updates log</h2>' +
      '<p class="section-sub">The four things most likely to change the paper or the answer key. Re-check these before the test.</p></div></div>';
    html += '<div class="grid g2">' + (E.updatesWatch || []).map(function (u) {
      return '<div class="card"><div class="row between" style="align-items:flex-start;gap:10px"><h3 class="card-title" style="font-size:1.04rem">' + esc(u.title) + '</h3>' +
        '<span class="chip ' + statusChipClass(u.status) + '" style="flex:none">' + esc(u.status) + '</span></div>' +
        '<p class="small" style="margin-top:9px;line-height:1.62">' + esc(u.detail) + '</p>' +
        '<div class="note-strip" style="margin-top:11px">' + icon('arrow-right', 15) + '<span><strong>Action:</strong> ' + esc(u.action) + '</span></div></div>';
    }).join('') + '</div></section>';

    /* ---- Official vs practice ---- */
    html += '<section id="sec-official" class="stack">';
    html += '<div class="section-head"><div><h2 class="section-title">' + icon('scale', 22) + ' Official fact vs practice design</h2>' +
      '<p class="section-sub">Exam-prep material often blurs what ECP has published with what a coaching guide invented. This table keeps the line visible.</p></div></div>';
    html += '<div class="table-wrap"><div class="compare-grid">' +
      '<div class="cmp-head">Item</div><div class="cmp-head">Official position</div><div class="cmp-head">In this app (practice)</div>' +
      (E.officialVsPractice || []).map(function (c) {
        return '<div class="cmp-item">' + esc(c.item) + '</div><div class="cmp-official">' + esc(c.official) + '</div><div class="cmp-practice">' + esc(c.practice) + '</div>';
      }).join('') + '</div></div></section>';

    /* ---- Sources ---- */
    html += '<section id="sec-sources" class="stack">';
    html += '<div class="section-head"><div><h2 class="section-title">' + icon('book', 22) + ' Sources &amp; official PDFs</h2>' +
      '<p class="section-sub">Every legal and factual claim in this app traces back to one of these documents. Local copies open offline.</p></div></div>';
    html += '<div class="source-list">' + (E.sources || []).map(function (src) {
      var links = '';
      if (src.url) links += '<a class="btn btn-outline btn-sm" href="' + esc(src.url) + '" target="_blank" rel="noopener">' + icon('external', 14) + ' Official link</a>';
      if (src.archiveUrl) links += '<a class="btn btn-outline btn-sm" href="' + esc(src.archiveUrl) + '" target="_blank" rel="noopener">' + icon('external', 14) + ' Archived copy</a>';
      if (src.local) links += '<a class="btn btn-soft btn-sm" href="' + esc(src.local) + '" target="_blank" rel="noopener">' + icon('brief', 14) + ' Local PDF</a>';
      return '<div class="source-item"><span class="card-icon">' + icon('brief', 18) + '</span><div style="min-width:0;flex:1">' +
        '<h4>' + esc(src.title) + '</h4><p>' + esc(src.note) + '</p><div class="source-links">' + links + '</div></div></div>';
    }).join('') + '</div>';
    html += '<div class="callout callout-info">' + icon('info', 20) + '<div><strong>Verification note.</strong> The official PDFs in <code>reference/</code> were archived from ECP pages during preparation. The live portal (jobs.ecp.gov.pk) and the ECP website remain the final authority. This app is independent and not affiliated with the Election Commission of Pakistan.</div></div>';
    html += '</section>';

    root.innerHTML = html;

    // Highlight the current tab according to the section in view
    var tabEls = root.querySelectorAll('.tabs .tab');
    function markTab(id) {
      tabEls.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#/brief?s=' + id); });
    }
    markTab(query.s || 'snapshot');
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { if (en.isIntersecting) markTab(en.target.id.replace('sec-', '')); });
      }, { rootMargin: '-120px 0px -65% 0px', threshold: 0 });
      root.querySelectorAll('section[id^="sec-"]').forEach(function (el) { io.observe(el); });
      AEC.onLeave(function () { io.disconnect(); });
    }
  };

  /* -------------------------------------- LEARN -------------------------------------- */

  function reviewedCount(key) {
    var subj = AEC.notes.subjects[key];
    if (!subj) return 0;
    var n = 0;
    (subj.sections || []).forEach(function (_, i) { if (AEC.state.notesRead[key + ':' + i]) n++; });
    return n;
  }

  function trackerHtml() {
    var tr = AEC.notes.tracker || { rows: [], watch: [] };
    var h = '<div class="card card-emerald" style="margin-bottom:18px"><div class="card-head" style="margin-bottom:4px"><div>' +
      '<span class="eyebrow on-dark">' + icon('globe', 15) + ' Running record</span>' +
      '<h2 class="section-title" style="color:#fdf8ea;margin-top:4px">' + esc(tr.title || 'Current affairs tracker') + '</h2>' +
      '<p class="section-sub" style="color:rgba(239,232,214,.8)">' + esc(tr.intro || '') + '</p></div>' +
      '<button class="btn btn-outline btn-sm no-print" type="button" data-print>' + icon('print', 15) + ' Print</button></div></div>';
    h += '<div class="stack-sm">' + (tr.rows || []).map(function (r) {
      return '<div class="card tracker-row"><div class="tracker-period">' + esc(r.period) + '</div><ul>' + (r.items || []).map(function (it) {
        return '<li>' + esc(it) + '</li>';
      }).join('') + '</ul></div>';
    }).join('') + '</div>';
    if ((tr.watch || []).length) {
      h += '<div class="trap-box" style="margin-top:18px"><h4>' + icon('alert', 17) + ' Watch list after 26 December 2026</h4><ul>' + tr.watch.map(function (w) {
        return '<li>' + esc(w) + '</li>';
      }).join('') + '</ul></div>';
    }
    return h;
  }

  function bindPrint(root) {
    root.querySelectorAll('[data-print]').forEach(function (b) {
      b.addEventListener('click', function () { window.print(); });
    });
  }

  AEC.views.learn = function (root, rest, query) {
    var sub = rest[0] || '';
    var N = AEC.notes;
    if (!sub) return learnHome(root);
    if (sub === 'final') return learnFinal(root);
    if (sub === 'tracker') return learnTracker(root);
    if (!N.subjects || !N.subjects[sub]) {
      AEC.setPage('Learn', 'Notes');
      root.innerHTML = '<div class="card"><div class="empty">' + icon('book', 28) + '<h3>Notes for that subject were not found</h3><p>Choose one of the eight syllabus subjects.</p><a class="btn btn-primary" href="#/learn">Back to Learn</a></div></div>';
      return;
    }
    return learnSubject(root, sub, query);
  };

  function learnHome(root) {
    AEC.setPage('Learn', 'High-yield notes');
    var N = AEC.notes;
    var ss = subjectStats();
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('book', 15) + ' Learn</span>' +
      '<h2>High-yield notes for all eight subjects</h2>' +
      '<p class="lead">' + esc(N.intro || 'Read one section, then test yourself in MCQ Practice on the same subject.') + '</p></div></div>';

    html += '<div class="subject-grid">';
    AEC.subjects.forEach(function (sub) {
      var block = N.subjects[sub.key];
      if (!block) return;
      var col = AEC.subjectColor(sub.key);
      var rev = reviewedCount(sub.key);
      var total = block.sections.length;
      var r = ss[sub.key];
      html += '<a class="subject-card" href="#/learn/' + sub.key + '" style="--subj:' + col + '">' +
        '<div class="subject-card-top"><span class="subject-icon" style="color:' + col + '">' + icon(sub.icon || 'book', 21) + '</span>' +
        '<span class="chip chip-gold">' + sub.marks + ' marks</span></div>' +
        '<h3>' + esc(sub.name) + '</h3>' +
        '<p class="subj-blurb">' + esc(sub.blurb) + '</p>' +
        '<div class="subj-meta">' + total + ' sections · ' + rev + '/' + total + ' reviewed' + (r.acc === null ? '' : ' · ' + r.acc + '% accuracy') + '</div>' +
        '<div class="bar bar-thin"><i style="width:' + Math.round(rev / total * 100) + '%;background:' + col + '"></i></div>' +
        '<div class="subj-foot"><span>Open notes</span><span>' + icon('arrow-right', 16) + '</span></div></a>';
    });
    html += '</div>';

    var tr = N.tracker || { rows: [] };
    var finalBlocks = (N.finalRevision && N.finalRevision.blocks) || [];
    html += '<div class="grid g2">' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('globe', 22) + ' ' + esc(tr.title || 'Current affairs tracker') + '</h2>' +
      '<p class="card-sub">' + (tr.rows || []).length + ' dated rows of verified 2026 events, with a watch list for what comes next.</p></div></div>' +
      '<p class="small muted">Current-affairs questions freeze on ' + esc(AEC.interviewData.updated || '26 December 2026') + '. If the test is held later, add verified events month by month.</p>' +
      '<div class="row mt-2"><a class="btn btn-soft btn-sm" href="#/learn/tracker">Open tracker ' + icon('arrow-right', 14) + '</a><a class="btn btn-outline btn-sm" href="#/learn/current-affairs">Read current-affairs notes</a></div></div>' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('zap', 22) + ' Final 48-hour revision sheet</h2>' +
      '<p class="card-sub">' + finalBlocks.length + ' one-page subject blocks of the facts most likely to be tested — print it and revise on the last two days.</p></div></div>' +
      '<p class="small muted">Use it after you have practised, not instead of practising. Each point is cross-referenced to the fuller notes.</p>' +
      '<div class="row mt-2"><a class="btn btn-gold btn-sm" href="#/learn/final">Open revision sheet ' + icon('arrow-right', 14) + '</a></div></div>' +
    '</div>';

    root.innerHTML = html;
  }

  function learnSubject(root, key, query) {
    var N = AEC.notes;
    var subj = N.subjects[key];
    var meta = AEC.subjectByKey[key] || { name: subj.title, marks: 0, blurb: '' };
    var col = AEC.subjectColor(key);
    AEC.setPage(meta.name, 'Learn · high-yield notes');

    var total = subj.sections.length;
    var rev = reviewedCount(key);
    var idxList = AEC.subjects.map(function (x) { return x.key; });
    var nextKey = idxList[(idxList.indexOf(key) + 1) % idxList.length];

    var html = '<div class="page-head"><div><span class="eyebrow" style="color:' + col + '">' + icon(meta.icon || 'book', 15) + ' Learn · ' + esc(subj.weight || (meta.marks + ' marks')) + '</span>' +
      '<h2>' + esc(subj.title || meta.name) + '</h2>' +
      '<p class="lead">' + esc(subj.approach || '') + '</p></div>' +
      '<div class="row no-print"><a class="btn btn-primary btn-sm" href="#/practice?subject=' + key + '">' + icon('target', 15) + ' Practice this subject</a>' +
      '<button class="btn btn-outline btn-sm" type="button" data-print>' + icon('print', 15) + ' Print notes</button></div></div>';

    html += '<div class="card card-pad-sm" style="padding:14px 18px"><div class="meter-row" style="margin-bottom:6px">' +
      '<span class="small strong">' + esc(meta.name) + ' — sections reviewed</span><span class="small muted" id="note-progress-label">' + rev + ' of ' + total + '</span></div>' +
      '<div class="bar bar-thin"><i id="note-progress-bar" style="width:' + Math.round(rev / total * 100) + '%;background:' + col + '"></i></div></div>';

    html += '<div class="note-layout"><div class="note-main">';
    subj.sections.forEach(function (sec, i) {
      var read = !!AEC.state.notesRead[key + ':' + i];
      html += '<article class="card note-section' + (read ? ' is-read' : '') + '" id="sec-' + i + '">' +
        '<div class="sec-head-row"><h3><span class="sec-no">' + AEC.pad2(i + 1) + '</span><span>' + esc(sec.h) + '</span></h3>' +
        '<button class="sec-check' + (read ? ' is-on' : '') + '" type="button" data-read="' + i + '" aria-pressed="' + (read ? 'true' : 'false') + '">' +
        icon(read ? 'check' : 'book', 14) + '<span>' + (read ? 'Reviewed' : 'Mark reviewed') + '</span></button></div>' +
        '<div>' + (sec.p || []).map(function (p) { return '<p class="note-p">' + inline(p) + '</p>'; }).join('') + '</div>' +
        '</article>';
    });
    html += '</div>';

    /* Sidebar */
    html += '<aside class="note-side no-print">' +
      '<div class="card toc"><h4>On this page</h4>' +
      subj.sections.map(function (sec, i) {
        var read = !!AEC.state.notesRead[key + ':' + i];
        return '<button type="button" class="toc-item' + (read ? ' is-read' : '') + '" data-goto="sec-' + i + '" data-toc="' + i + '"><b>' + AEC.pad2(i + 1) + '</b><span>' + esc(sec.h) + '</span></button>';
      }).join('') +
      '</div>' +
      '<div class="trap-box"><h4>' + icon('alert', 17) + ' Common traps</h4><ul>' + (subj.traps || []).map(function (t) { return '<li>' + inline(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card card-pad-sm"><h4 style="font-family:var(--font-ui);font-size:.72rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Keep going</h4>' +
      '<div class="stack-sm">' +
      '<a class="btn btn-primary btn-sm btn-block" href="#/practice?subject=' + key + '">' + icon('target', 15) + ' Practice ' + esc(meta.name) + '</a>' +
      (key === 'current-affairs' ? '<a class="btn btn-outline btn-sm btn-block" href="#/learn/tracker">' + icon('globe', 15) + ' 2026 tracker</a>' : '') +
      '<a class="btn btn-outline btn-sm btn-block" href="#/learn/' + nextKey + '">Next: ' + esc(AEC.subjectName(nextKey)) + ' ' + icon('arrow-right', 14) + '</a>' +
      '<a class="btn btn-ghost btn-sm btn-block" href="#/learn">All subjects</a>' +
      '</div></div>' +
      '</aside></div>';

    if (key === 'current-affairs') {
      html += '<div class="mt-2" id="tracker"><h2 class="section-title" style="margin-bottom:10px">' + icon('globe', 22) + ' Current affairs tracker 2026</h2>' + trackerHtml() + '</div>';
    }

    root.innerHTML = html;

    function refreshProgress() {
      var n = reviewedCount(key);
      var lbl = root.querySelector('#note-progress-label');
      var bar = root.querySelector('#note-progress-bar');
      if (lbl) lbl.textContent = n + ' of ' + total;
      if (bar) bar.style.width = Math.round(n / total * 100) + '%';
    }

    root.querySelectorAll('.sec-check').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = btn.dataset.read;
        var k = key + ':' + i;
        var on = !AEC.state.notesRead[k];
        if (on) AEC.state.notesRead[k] = 1; else delete AEC.state.notesRead[k];
        AEC.save();
        btn.classList.toggle('is-on', on);
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        btn.innerHTML = icon(on ? 'check' : 'book', 14) + '<span>' + (on ? 'Reviewed' : 'Mark reviewed') + '</span>';
        var sec = root.querySelector('#sec-' + i);
        if (sec) sec.classList.toggle('is-read', on);
        var toc = root.querySelector('[data-toc="' + i + '"]');
        if (toc) toc.classList.toggle('is-read', on);
        refreshProgress();
      });
    });

    root.querySelectorAll('[data-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var el = document.getElementById(btn.dataset.goto);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    bindPrint(root);

    if (query && query.s) {
      // highlight the section arrived at via search
      var target = document.getElementById('sec-' + query.s);
      if (target) { target.style.boxShadow = '0 0 0 3px rgba(196,151,60,.55)'; setTimeout(function () { target.style.boxShadow = ''; }, 2200); }
    }
  }

  function learnTracker(root) {
    AEC.setPage('Current affairs tracker', 'Learn · Jan–Dec 2026');
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('globe', 15) + ' Learn · Current affairs</span>' +
      '<h2>2026 — a dated record you can revise</h2>' +
      '<p class="lead">' + esc((AEC.notes.tracker && AEC.notes.tracker.intro) || '') + '</p></div>' +
      '<div class="row no-print"><a class="btn btn-outline btn-sm" href="#/learn/current-affairs">' + icon('book', 15) + ' Current-affairs notes</a>' +
      '<a class="btn btn-soft btn-sm" href="#/practice?subject=current-affairs">' + icon('target', 15) + ' Practice current affairs</a></div></div>';
    html += trackerHtml();
    root.innerHTML = html;
    bindPrint(root);
  }

  function learnFinal(root) {
    AEC.setPage('Final 48-hour revision', 'Learn · last-minute sheet');
    var fr = AEC.notes.finalRevision || { title: 'Final revision', blocks: [] };
    if (!AEC.state.notesRead.final) { AEC.state.notesRead.final = 1; AEC.save(); }
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('zap', 15) + ' Learn · final stretch</span>' +
      '<h2>' + esc(fr.title || 'Final 48-hour revision sheet') + '</h2>' +
      '<p class="lead">' + esc(AEC.notes.intro || '') + ' Each block below is one page of the highest-yield facts. Read it the night before, then again on the morning of the test.</p></div>' +
      '<div class="row no-print"><button class="btn btn-outline btn-sm" type="button" data-print>' + icon('print', 15) + ' Print sheet</button>' +
      '<a class="btn btn-primary btn-sm" href="#/mock">' + icon('mock', 15) + ' Take a full mock</a></div></div>';

    html += '<div class="grid g2">' + (fr.blocks || []).map(function (b, i) {
      return '<div class="card final-block"><h3><span class="stage-num" style="width:30px;height:30px;font-size:.85rem">' + (i + 1) + '</span>' + esc(b.subject) + '</h3>' +
        '<ul>' + (b.points || []).map(function (p) { return '<li>' + inline(p) + '</li>'; }).join('') + '</ul></div>';
    }).join('') + '</div>';

    html += '<div class="card card-emerald"><div class="card-head"><div><h2 class="card-title" style="color:#fdf8ea">' + icon('lightbulb', 22) + ' Exam-day pointers</h2></div></div>' +
      '<ul style="padding-left:1.15rem;list-style:disc">' + (AEC.exam.examDayFacts || []).map(function (f) {
        return '<li class="small" style="margin:6px 0;color:rgba(243,236,218,.92)">' + esc(f) + '</li>';
      }).join('') + '</ul></div>';

    root.innerHTML = html;
    bindPrint(root);
  }

  /* --------------------------------- exports --------------------------------- */
  AEC.subjectStats = subjectStats;
  AEC.overallStats = overallStats;
  AEC.applyStatus = applyStatus;
})();
