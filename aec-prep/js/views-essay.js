/* AEC Prep — Essay Lab: guide, topics, model essays and the timed writing simulator. */
(function () {
  'use strict';

  var AEC = window.AEC;
  var icon = AEC.icon, esc = AEC.esc, inline = AEC.inline;
  var ESSAY_MIN = 120;
  var TOTAL_SEC = ESSAY_MIN * 60;

  function data() { return AEC.essays || {}; }
  function findTopic(id) { return (data().topics || []).filter(function (t) { return t.id === id; })[0] || null; }
  function findModel(id) { return (data().modelEssays || []).filter(function (m) { return m.id === id; })[0] || null; }

  function countWords(text) {
    var t = String(text || '').trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(function (w) { return /[A-Za-z0-9\u0600-\u06FF]/.test(w); }).length;
  }

  function tabsHtml(active) {
    var tabs = [
      ['guide', 'Guide', '#/essay', 'compass'],
      ['topics', '12 topics', '#/essay/topics', 'list'],
      ['models', 'Model essays', '#/essay/models', 'book'],
      ['write', 'Writing simulator', '#/essay/write', 'essay']
    ];
    return '<nav class="tabs" aria-label="Essay Lab sections">' + tabs.map(function (t) {
      return '<a class="tab' + (active === t[0] ? ' is-active' : '') + '" href="' + t[2] + '">' + icon(t[3], 15) + ' ' + esc(t[1]) + '</a>';
    }).join('') + '</nav>';
  }

  function defaultTimer() { return { running: false, endsAt: null, remainingSec: TOTAL_SEC }; }

  function newDraft(topic) {
    AEC.state.essay.draft = {
      title: topic ? topic.title : '', topicId: topic ? topic.id : '', text: '',
      timer: defaultTimer(), updatedAt: Date.now()
    };
    AEC.save();
    AEC.go('#/essay/write');
  }

  function startDraftWithTopic(topicId) {
    var t = findTopic(topicId);
    if (!t) { AEC.go('#/essay/write'); return; }
    var d = AEC.state.essay.draft;
    if (d && d.text && d.text.trim()) {
      AEC.confirm({
        title: 'Start a fresh draft on this topic?',
        message: 'Your current draft in the simulator will be replaced. If you want to keep it, cancel, open the simulator and use “Save snapshot” first.',
        confirmLabel: 'Replace and open simulator', danger: true,
        onConfirm: function () { newDraft(t); }
      });
    } else newDraft(t);
  }
  AEC.startEssayWithTopic = startDraftWithTopic;

  /* ================================== GUIDE ================================== */

  function renderGuide(root) {
    AEC.setPage('Essay Lab', 'English essay · 1,500 words · 2 hours');
    var E = data(), rules = E.officialRules || [];

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('essay', 15) + ' Essay Lab</span>' +
      '<h2>The 1,500-word essay, decoded</h2>' +
      '<p class="lead">After the MCQ screening comes the English essay: about 1,500 words in two hours, with 50% needed to qualify. This lab turns the official expectations — logical sequence, research-based knowledge, expression — into a routine you can rehearse.</p></div>' +
      '<div class="row"><span class="chip chip-gold">' + icon('clock', 13) + ' 2 hours</span><span class="chip chip-gold">' + icon('essay', 13) + ' ~1,500 words</span><span class="chip chip-green">50% qualifies</span></div></div>';

    html += tabsHtml('guide');

    html += '<div class="grid g2" style="grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr)">' +
      '<div class="card card-emerald"><span class="eyebrow on-dark">' + icon('brief', 14) + ' Official rules · ECP essay policy</span>' +
      '<h3 style="font-family:var(--font-display);font-size:1.3rem;color:#fdf8ea;margin-top:7px">What the notice says</h3>' +
      '<ul class="stack-sm" style="margin-top:12px;padding-left:1.15rem;list-style:disc">' + rules.map(function (r) {
        return '<li class="small" style="color:rgba(243,236,218,.92);line-height:1.6">' + esc(r) + '</li>';
      }).join('') + '</ul>' +
      '<div class="row mt-3"><a class="btn btn-outline btn-sm" href="reference/AEC_Essay_Policy_Instructions.pdf" target="_blank" rel="noopener">' + icon('brief', 14) + ' Official PDF</a>' +
      '<a class="btn btn-gold btn-sm" href="#/essay/write">' + icon('play', 14) + ' Open the simulator</a></div></div>' +

      '<div class="stack"><div class="callout callout-gold">' + icon('info', 20) + '<div><span class="callout-title">Practice material, clearly labelled</span>' + esc(E.practiceNote || '') + '</div></div>' +
      '<div class="card card-pad-sm"><h3 class="card-title" style="font-size:1.02rem">' + icon('lightbulb', 18) + ' The examiner in one sentence</h3>' +
      '<p class="small" style="margin-top:7px;line-height:1.62">A strong script reads as <strong>one argued answer</strong> to the exact question — accurate on facts, ordered in paragraphs, formal in tone, and finished. Depth in three arguments beats ten points listed without connections.</p>' +
      '<div class="row mt-2"><a class="btn btn-soft btn-sm" href="#/essay/topics">' + icon('list', 14) + ' Browse 12 practice topics</a><a class="btn btn-outline btn-sm" href="#/essay/models">' + icon('book', 14) + ' Read model essays</a></div></div></div>' +
    '</div>';

    /* Rubric */
    html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('scale', 22) + ' How marks are shaped</h2>' +
      '<p class="section-sub">This 100-mark rubric is a practice tool built around what ECP says it assesses; ECP does not publish its own marking scheme.</p></div><span class="chip chip-gold">Practice rubric · 100 marks</span></div>' +
      '<div class="rubric-grid">' + (E.rubric || []).map(function (r) {
        return '<div class="card rubric-card"><div class="rubric-weight">' + r.weight + '<small> marks</small></div><h3>' + esc(r.name) + '</h3>' +
          '<div><div class="xs strong" style="letter-spacing:.08em;text-transform:uppercase;color:var(--gold-700);margin-bottom:2px">Examiners reward</div>' +
          '<ul>' + (r.lookFor || []).map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></div>' +
          '<div><div class="xs strong" style="letter-spacing:.08em;text-transform:uppercase;color:var(--emerald-700);margin-bottom:2px">How to earn it</div>' +
          '<ul>' + (r.maximise || []).map(function (x) { return '<li>' + inline(x) + '</li>'; }).join('') + '</ul></div></div>';
      }).join('') + '</div></section>';

    /* Time plan */
    html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('clock', 22) + ' Your two hours, planned</h2>' +
      '<p class="section-sub">120 minutes, five phases. The simulator tracks the clock and tells you which phase you should be in.</p></div></div>' +
      '<div class="plan-list">' + (E.timePlan || []).map(function (p) {
        return '<div class="card plan-step"><span class="plan-min">' + icon('clock', 13) + ' ' + esc(p.minutes) + ' min</span>' +
          '<h4>' + esc(p.phase) + '</h4><div class="plan-target">' + esc(p.target) + '</div>' +
          '<ul>' + (p.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></section>';

    /* Structure + traps */
    html += '<div class="grid g2" style="grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:start">' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('layers', 20) + ' The anatomy of a high-scoring essay</h2>' +
      '<p class="card-sub">Six parts, one continuous argument. Word ranges are for a ~1,500-word script.</p></div></div>' +
      (E.structure || []).map(function (s, i) {
        return '<div class="struct-row"><div><h4><span class="sec-no" style="color:var(--gold-700);margin-right:5px">' + AEC.pad2(i + 1) + '</span>' + esc(s.part) + '</h4></div>' +
          '<div><p class="job">' + esc(s.job) + '</p><ul>' + (s.tips || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul></div></div>';
      }).join('') + '</div>' +
      '<div class="stack"><div class="trap-box"><h4>' + icon('alert', 17) + ' Traps that cost marks</h4><ul>' + (E.traps || []).map(function (t) { return '<li>' + inline(t) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="card"><h3 class="card-title" style="font-size:1.04rem">' + icon('check', 20) + ' Final checklist</h3>' +
      '<p class="card-sub mb-2">Run this list in the last ten minutes — or tick it live in the simulator.</p>' +
      '<div class="checklist">' + (E.checklist || []).map(function (c) {
        return '<div class="row" style="align-items:flex-start;gap:9px;padding:4px 0"><span style="color:var(--emerald-600);margin-top:2px">' + icon('check', 14) + '</span><span class="small">' + inline(c) + '</span></div>';
      }).join('') + '</div></div></div>' +
    '</div>';

    /* Phrase bank */
    html += '<section class="stack"><div class="section-head"><div><h2 class="section-title">' + icon('quote', 22) + ' Phrase bank — signpost, don\'t decorate</h2>' +
      '<p class="section-sub">Useful academic connectors and sentence frames. Use them sparingly; clear thinking matters more than ornate phrasing.</p></div></div>' +
      '<div class="grid g2">' + (E.phraseBank || []).map(function (g) {
        return '<div class="phrase-group"><h4>' + esc(g.label) + '</h4><ul style="margin:0;padding-left:1.1rem">' + (g.items || []).map(function (it) { return '<li>' + inline(it) + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></section>';

    html += '<div class="card card-gold"><div class="row between"><div><h3 class="card-title">' + icon('play', 20) + ' Ready to write under the clock?</h3>' +
      '<p class="small mt-1" style="color:#5f4510">Pick a topic, set the 2-hour clock running, and let the simulator count words, suggest your phase and autosave every few words.</p></div>' +
      '<div class="row"><a class="btn btn-primary" href="#/essay/topics">' + icon('list', 16) + ' Choose a topic</a><a class="btn btn-outline" href="#/essay/write">' + icon('essay', 16) + ' Open a blank draft</a></div></div></div>';

    root.innerHTML = html;
    root.onclick = null;
  }

  /* ================================== TOPICS ================================== */

  function renderTopics(root) {
    AEC.setPage('Essay topics', 'Essay Lab · 12 practice topics');
    var topics = data().topics || [];
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('list', 15) + ' Essay Lab</span>' +
      '<h2>Twelve practice topics, fully planned</h2>' +
      '<p class="lead">Each topic gives you a hook, a thesis, a paragraph-by-paragraph outline, evidence, pitfalls and keywords — so you spend your practice time writing, not wondering where to start.</p></div>' +
      '<div class="row"><a class="btn btn-outline btn-sm" href="#/essay">' + icon('compass', 15) + ' Essay guide</a><a class="btn btn-primary btn-sm" href="#/essay/write">' + icon('essay', 15) + ' Open simulator</a></div></div>' +
      tabsHtml('topics') +
      '<div class="note-strip">' + icon('info', 15) + '<span>These topics are original practice prompts modelled on the themes ECP has used (polity, economy, society, climate, technology, foreign policy, ethics). They are not leaked or predicted exam questions.</span></div>' +
      '<div class="topic-grid">' + topics.map(function (t) {
        return '<a class="topic-card" href="#/essay/topic/' + t.id + '">' +
          '<span class="chip chip-gold" style="align-self:flex-start">' + esc(t.category) + '</span>' +
          '<h3>' + esc(t.title) + '</h3><p>' + esc(t.fit) + '</p>' +
          '<span class="topic-cta">Open plan ' + icon('arrow-right', 15) + '</span></a>';
      }).join('') + '</div>';
    root.innerHTML = html;
    root.onclick = null;
  }

  function renderTopic(root, id) {
    var t = findTopic(id);
    if (!t) {
      AEC.setPage('Topic not found', 'Essay Lab');
      root.innerHTML = '<div class="card"><div class="empty">' + icon('essay', 28) + '<h3>That essay topic was not found</h3><p>Browse the twelve practice topics instead.</p><a class="btn btn-primary" href="#/essay/topics">All topics</a></div></div>';
      return;
    }
    AEC.setPage('Essay topic', 'Essay Lab · ' + t.category);
    var words = 0;
    var html = '<div class="row between"><a class="btn btn-ghost btn-sm" href="#/essay/topics">' + icon('arrow-left', 15) + ' All topics</a>' +
      '<div class="row"><button class="btn btn-primary btn-sm" type="button" data-write-topic="' + t.id + '">' + icon('essay', 15) + ' Write on this topic</button>' +
      '<button class="btn btn-outline btn-sm" type="button" data-print>' + icon('print', 15) + ' Print plan</button></div></div>' +
      '<div class="card"><div class="row" style="gap:8px;margin-bottom:10px"><span class="chip chip-gold">' + esc(t.category) + '</span><span class="chip">Practice topic</span></div>' +
      '<h2 style="font-size:clamp(1.35rem,2.6vw,1.85rem);line-height:1.28">' + esc(t.prompt) + '</h2>' +
      '<p class="small muted" style="margin-top:10px;max-width:78ch">' + esc(t.fit) + '</p>' +
      '<div class="grid g2 mt-3">' +
        '<div class="callout callout-gold" style="flex-direction:column;gap:4px"><span class="eyebrow" style="color:var(--gold-700)">' + icon('sparkle', 14) + ' Opening hook — adapt, don\'t copy</span><span style="font-family:var(--font-display);font-size:1.02rem;line-height:1.6;font-style:italic">“' + esc(t.hook) + '”</span></div>' +
        '<div class="callout callout-success" style="flex-direction:column;gap:4px"><span class="eyebrow" style="color:var(--emerald-700)">' + icon('target', 14) + ' Thesis — the spine of your essay</span><span style="font-size:.94rem;line-height:1.6">' + esc(t.thesis) + '</span></div>' +
      '</div></div>' +

      '<div class="grid g2" style="grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);align-items:start">' +
        '<div class="card"><h3 class="card-title">' + icon('layers', 20) + ' Paragraph-by-paragraph outline</h3>' +
        '<p class="card-sub mb-2">One controlling idea per block. Add your own examples as you read.</p><div class="outline-list">' +
        (t.outline || []).map(function (o, i) {
          return '<div class="outline-block"><span class="outline-num">' + (i + 1) + '</span><div><h4>' + esc(o.h) + '</h4><ul>' + (o.pts || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div></div>';
        }).join('') + '</div></div>' +
        '<div class="stack">' +
          '<div class="card"><h3 class="card-title" style="font-size:1.04rem">' + icon('brief', 18) + ' Evidence &amp; examples to deploy</h3><ul class="stack-sm" style="margin-top:9px;padding-left:1.1rem;list-style:disc">' +
          (t.evidence || []).map(function (e) { return '<li class="small" style="line-height:1.55">' + esc(e) + '</li>'; }).join('') + '</ul>' +
          '<p class="xs muted mt-2">Verify any figure before the exam. A qualitative, accurate point beats a precise statistic you cannot defend.</p></div>' +
          '<div class="trap-box"><h4>' + icon('alert', 17) + ' Pitfalls to avoid</h4><ul>' + (t.pitfalls || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>' +
          '<div class="card card-pad-sm"><h4 style="font-family:var(--font-ui);font-size:.72rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin-bottom:8px">Keywords to use precisely</h4>' +
          '<div class="filter-row">' + (t.keywords || []).map(function (k) { return '<span class="chip">' + esc(k) + '</span>'; }).join('') + '</div></div>' +
        '</div>' +
      '</div>' +
      '<div class="card card-gold"><div class="row between"><div><h3 class="card-title">' + icon('play', 20) + ' Turn this plan into a script</h3>' +
      '<p class="small mt-1" style="color:#5f4510">The simulator pre-fills the title and starts with a blank page. Give yourself the full two hours, then self-assess against the rubric.</p></div>' +
      '<button class="btn btn-primary" type="button" data-write-topic="' + t.id + '">' + icon('essay', 16) + ' Start writing this essay</button></div></div>';

    root.innerHTML = html;
    root.onclick = function (e) {
      var b = e.target.closest('[data-write-topic]');
      if (b) { startDraftWithTopic(b.dataset.writeTopic); return; }
      if (e.target.closest('[data-print]')) window.print();
    };
  }

  /* ================================== MODEL ESSAYS ================================== */

  function renderModels(root) {
    AEC.setPage('Model essays', 'Essay Lab · annotated models');
    var models = data().modelEssays || [];
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('book', 15) + ' Essay Lab</span>' +
      '<h2>Model essays to learn the moves from</h2>' +
      '<p class="lead">Two complete practice essays that show how the rubric works in practice — a strong opening, developed paragraphs, a counterargument and a conclusion that answers the question. Read them for structure and tone, then write your own.</p></div>' +
      '<div class="row"><a class="btn btn-outline btn-sm" href="#/essay/topics">' + icon('list', 15) + ' Topic plans</a><a class="btn btn-primary btn-sm" href="#/essay/write">' + icon('essay', 15) + ' Write your own</a></div></div>' +
      tabsHtml('models');
    html += '<div class="callout callout-gold">' + icon('info', 20) + '<div><span class="callout-title">Read critically</span>These are original practice essays, not ECP model answers. The topics are close to the 1,500-word requirement but shorter so you can study them in one sitting — use the paragraph jobs as a template for your own full-length scripts.</div></div>';

    html += '<div class="stack">';
    models.forEach(function (m) {
      var words = countWords((m.paragraphs || []).map(function (p) { return p.text; }).join(' '));
      var linked = findTopic(m.topicId);
      html += '<div class="card"><div class="row between" style="align-items:flex-start"><div style="min-width:0">' +
        '<div class="row" style="gap:7px;margin-bottom:8px"><span class="chip chip-gold">' + esc(m.category) + '</span><span class="chip">' + icon('clock', 12) + ' ~' + words + ' words</span><span class="chip">' + (m.paragraphs || []).length + ' paragraphs</span></div>' +
        '<h3 style="font-size:1.22rem;line-height:1.35">' + esc(m.title) + '</h3>' +
        '<p class="small muted" style="margin-top:7px;max-width:76ch">' + esc(m.note) + '</p></div></div>' +
        '<div class="row mt-2"><a class="btn btn-primary btn-sm" href="#/essay/model/' + m.id + '">' + icon('book', 15) + ' Read the model essay</a>' +
        (linked ? '<a class="btn btn-outline btn-sm" href="#/essay/topic/' + linked.id + '">' + icon('list', 15) + ' Topic plan</a><button class="btn btn-ghost btn-sm" type="button" data-write-topic="' + linked.id + '">' + icon('essay', 15) + ' Write on this topic</button>' : '') +
        '</div></div>';
    });
    html += '</div>';
    root.innerHTML = html;
    root.onclick = function (e) {
      var b = e.target.closest('[data-write-topic]');
      if (b) startDraftWithTopic(b.dataset.writeTopic);
    };
  }

  function renderModel(root, id) {
    var m = findModel(id);
    if (!m) {
      AEC.setPage('Model not found', 'Essay Lab');
      root.innerHTML = '<div class="card"><div class="empty">' + icon('essay', 28) + '<h3>That model essay was not found</h3><p>Browse the available model essays.</p><a class="btn btn-primary" href="#/essay/models">Model essays</a></div></div>';
      return;
    }
    AEC.setPage('Model essay', 'Essay Lab · ' + m.category);
    var words = countWords((m.paragraphs || []).map(function (p) { return p.text; }).join(' '));
    var linked = findTopic(m.topicId);
    var html = '<div class="row between no-print"><a class="btn btn-ghost btn-sm" href="#/essay/models">' + icon('arrow-left', 15) + ' Model essays</a>' +
      '<div class="row"><button class="btn btn-outline btn-sm" type="button" data-print>' + icon('print', 15) + ' Print</button>' +
      (linked ? '<button class="btn btn-primary btn-sm" type="button" data-write-topic="' + linked.id + '">' + icon('essay', 15) + ' Write on this topic</button>' : '') + '</div></div>' +
      '<article class="card model-paper"><div class="row" style="gap:7px;margin-bottom:10px"><span class="eyebrow">' + icon('book', 14) + ' Model essay · practice</span><span class="chip">' + esc(m.category) + '</span><span class="chip">~' + words + ' words</span></div>' +
      '<h2 class="model-title">' + esc(m.title) + '</h2>' +
      '<div class="callout callout-gold mt-3 no-print">' + icon('info', 18) + '<div>' + esc(m.note) + '</div></div>' +
      '<div class="model-body">' + (m.paragraphs || []).map(function (p, i) {
        return (i > 0 ? '<h4>' + esc(p.h) + '</h4>' : '') + '<p>' + esc(p.text) + '</p>';
      }).join('') + '</div>' +
      (linked ? '<hr class="divider mt-4"><div class="row between no-print"><p class="small muted">Now write it in your own words under exam conditions.</p><button class="btn btn-primary" type="button" data-write-topic="' + linked.id + '">' + icon('essay', 16) + ' Open this topic in the simulator</button></div>' : '') +
      '</article>';
    root.innerHTML = html;
    root.onclick = function (e) {
      var b = e.target.closest('[data-write-topic]');
      if (b) { startDraftWithTopic(b.dataset.writeTopic); return; }
      if (e.target.closest('[data-print]')) window.print();
    };
  }

  /* ================================== WRITING SIMULATOR ================================== */

  var essayTimer = null;

  function renderSimulator(root, query) {
    AEC.setPage('Writing simulator', 'Essay Lab · 2-hour timed draft');
    clearInterval(essayTimer);
    var E = data();
    var topics = E.topics || [];
    var d = AEC.state.essay.draft;
    if (!d) { d = AEC.state.essay.draft = { title: '', topicId: '', text: '', timer: defaultTimer(), updatedAt: 0 }; }
    if (!d.timer) d.timer = defaultTimer();
    if (d.timer.remainingSec == null) d.timer.remainingSec = TOTAL_SEC;
    if (!AEC.state.essay.checklist) AEC.state.essay.checklist = {};

    if (query && query.topic) {
      var qt = findTopic(query.topic);
      if (qt && (!d.text || !d.text.trim())) { d.title = qt.title; d.topicId = qt.id; AEC.save(); }
    }

    var phases = (E.timePlan || []).map(function (p) {
      return { start: parseInt(p.minutes, 10) || 0, name: p.phase, target: p.target };
    });
    if (!phases.length) phases = [{ start: 0, name: 'Write', target: 'about 1,500 words' }];

    function timerRemainingSec() {
      var tm = d.timer;
      if (tm.running && tm.endsAt) return Math.max(0, (tm.endsAt - Date.now()) / 1000);
      return Math.max(0, tm.remainingSec == null ? TOTAL_SEC : tm.remainingSec);
    }
    function timerElapsedSec() { return TOTAL_SEC - timerRemainingSec(); }
    function currentPhase() {
      var mins = timerElapsedSec() / 60, cur = phases[0];
      phases.forEach(function (p) { if (mins >= p.start) cur = p; });
      return cur;
    }

    function historyHtml() {
      var hist = AEC.state.essay.history || [];
      var h = '<div class="card-head" style="margin-bottom:8px"><div><h3 class="card-title" style="font-size:1.04rem">' + icon('save', 19) + ' Draft history</h3>' +
        '<p class="card-sub">' + (hist.length ? hist.length + ' snapshot' + (hist.length === 1 ? '' : 's') + ' saved in this browser.' : 'No snapshots yet — use “Save snapshot” to keep a version of this draft.') + '</p></div></div>';
      if (!hist.length) {
        return h + '<p class="small muted">Saved versions appear here with word count and time on the clock, so you can see how quickly you write and reload an earlier draft.</p>';
      }
      return h + '<div class="stack-sm">' + hist.map(function (item, i) {
        return '<div class="hist-row"><div style="min-width:0"><div class="strong small" style="line-height:1.4">' + esc(item.title || 'Untitled essay') + '</div>' +
          '<div class="xs muted">' + AEC.fmtDateTime(item.at) + ' · ' + item.words + ' words' + (item.usedSec ? ' · ' + AEC.fmtClock(item.usedSec, true) + ' on the clock' : '') + '</div></div>' +
          '<div class="row nowrap"><button class="btn btn-soft btn-sm" type="button" data-hist-load="' + i + '">Load</button>' +
          '<button class="btn btn-ghost btn-sm btn-icon" type="button" data-hist-del="' + i + '" aria-label="Delete snapshot">' + icon('trash', 15) + '</button></div></div>';
      }).join('') + '</div>';
    }

    var words0 = countWords(d.text);
    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('essay', 15) + ' Essay Lab · Writing simulator</span>' +
      '<h2>Write under exam conditions</h2>' +
      '<p class="lead">A blank page, a two-hour clock and a live word meter. Your draft is stored in this browser only — save snapshots to history when you want to keep a version.</p></div>' +
      '<div class="row"><button class="btn btn-outline btn-sm" type="button" data-print>' + icon('print', 15) + ' Print draft</button>' +
      '<a class="btn btn-ghost btn-sm" href="#/essay">' + icon('compass', 15) + ' Essay guide</a></div></div>' +
      tabsHtml('write');

    html += '<div class="essay-write"><div class="stack">' +
      '<div class="card editor-card">' +
        '<div class="editor-bar"><div class="editor-title"><span class="card-icon" style="width:34px;height:34px;border-radius:10px">' + icon('essay', 18) + '</span>' +
          '<input id="essay-title" type="text" maxlength="160" placeholder="Essay title — your own or a practice topic" value="' + esc(d.title || '') + '" aria-label="Essay title"></div>' +
          '<span class="chip chip-gold">' + icon('clock', 12) + ' 2 hours · ~1,500 words</span></div>' +
        '<textarea id="essay-text" spellcheck="false" aria-label="Essay draft" placeholder="Start with your hook and thesis…&#10;&#10;Tip: leave a blank line between paragraphs. The draft autosaves as you type.">' + esc(d.text || '') + '</textarea>' +
        '<div class="editor-foot"><div class="row"><span id="essay-save-state" class="save-state">' + (d.updatedAt ? 'Draft saved in this browser' : 'Nothing written yet — autosaves as you type') + '</span></div>' +
          '<div class="row"><span class="xs muted" id="essay-foot-words">' + words0 + ' word' + (words0 === 1 ? '' : 's') + '</span>' +
          '<button class="btn btn-gold btn-sm" id="essay-snapshot" type="button">' + icon('save', 15) + ' Save snapshot</button></div></div>' +
      '</div>' +
      '<div class="card" id="essay-history">' + historyHtml() + '</div>' +
    '</div>';

    html += '<aside class="stack">' +
      '<div class="card essay-clock" id="essay-clock-card">' +
        '<div class="essay-clock-head"><span class="eyebrow">' + icon('clock', 14) + ' Essay clock</span>' +
        '<div class="row nowrap" style="gap:4px">' +
          '<button class="btn btn-primary btn-sm" id="clock-toggle" type="button"></button>' +
          '<button class="btn btn-ghost btn-sm btn-icon" id="clock-reset" type="button" aria-label="Reset essay clock" title="Reset clock">' + icon('refresh', 15) + '</button></div></div>' +
        '<div class="clock-big" id="essay-clock">' + AEC.fmtClock(timerRemainingSec(), true) + '</div>' +
        '<div class="xs muted" id="essay-phase"></div>' +
      '</div>' +

      '<div class="card word-meter">' +
        '<div class="row between"><div class="word-big"><span id="wm-big">' + words0 + '</span> <small>words</small></div><span class="chip" id="wm-chip">of ~1,500</span></div>' +
        '<div class="wmeter-track"><div class="wmeter-zone" style="left:75%;width:16.7%"></div><div class="wmeter-fill" id="wm-fill" style="width:0%"></div></div>' +
        '<div class="wmeter-scale"><span>0</span><span>750</span><span>1,350–1,650</span><span>1,800</span></div>' +
        '<p class="xs muted" id="wm-status" style="margin-top:9px"></p>' +
        '<p class="xs muted" id="wm-paras" style="margin-top:3px"></p>' +
      '</div>' +

      '<div class="card card-pad-sm"><div class="field"><label for="essay-topic-pick">Practice topic</label>' +
        '<select class="select" id="essay-topic-pick"><option value="">My own title</option>' + topics.map(function (t) {
          return '<option value="' + t.id + '"' + (d.topicId === t.id ? ' selected' : '') + '>' + esc(t.title) + '</option>';
        }).join('') + '</select></div>' +
        (d.topicId ? '<a class="btn btn-outline btn-sm btn-block mt-2" href="#/essay/topic/' + d.topicId + '">' + icon('list', 14) + ' Open the topic plan</a>' : '') +
        '<p class="xs muted mt-2">Choosing a topic pre-fills the title and links its plan. Your writing is never replaced.</p></div>' +

      '<div class="card card-pad-sm"><div class="row between" style="margin-bottom:6px"><h3 class="card-title" style="font-size:.96rem">' + icon('check', 18) + ' Final checklist</h3>' +
        '<span class="xs muted" id="chk-count"></span></div>' +
        '<div class="checklist">' + (E.checklist || []).map(function (c, i) {
          return '<label><input type="checkbox" data-check="' + i + '"' + (AEC.state.essay.checklist[i] ? ' checked' : '') + '><span>' + inline(c) + '</span></label>';
        }).join('') + '</div>' +
        '<div class="row between" style="margin-top:8px"><button class="btn btn-ghost btn-sm" id="chk-reset" type="button">Clear ticks</button><span class="xs muted">Run this before you submit.</span></div></div>' +

      '<div class="card card-pad-sm"><div class="stack-sm">' +
        '<button class="btn btn-gold btn-sm btn-block" id="essay-snapshot-2" type="button">' + icon('save', 15) + ' Save snapshot to history</button>' +
        '<button class="btn btn-outline btn-sm btn-block" id="essay-clear" type="button">' + icon('trash', 15) + ' Clear editor</button>' +
        '<p class="xs muted">Snapshots stay in this browser. Back everything up from <a href="#/progress">Progress &amp; Data</a>.</p></div></div>' +
    '</aside></div>';

    root.innerHTML = html;

    var titleEl = root.querySelector('#essay-title');
    var textEl = root.querySelector('#essay-text');
    var saveEl = root.querySelector('#essay-save-state');
    var clockEl = root.querySelector('#essay-clock');
    var clockCard = root.querySelector('#essay-clock-card');
    var phaseEl = root.querySelector('#essay-phase');
    var toggleEl = root.querySelector('#clock-toggle');
    var chkCount = root.querySelector('#chk-count');
    var wmBig = root.querySelector('#wm-big'), wmFill = root.querySelector('#wm-fill'), wmChip = root.querySelector('#wm-chip');
    var wmStatus = root.querySelector('#wm-status'), wmParas = root.querySelector('#wm-paras');
    var saveTimer = null;

    function syncClock() {
      var rem = timerRemainingSec();
      if (clockEl) clockEl.textContent = AEC.fmtClock(rem, true);
      if (clockCard) clockCard.classList.toggle('is-warn', rem <= 600);
      if (phaseEl) {
        if (rem <= 0) phaseEl.textContent = 'Time is up — finish the sentence and proofread.';
        else if (d.timer.running) { var ph = currentPhase(); phaseEl.textContent = ph.name + ' · ' + ph.target; }
        else if (rem < TOTAL_SEC) phaseEl.textContent = 'Clock paused — ' + AEC.fmtClock(rem, true) + ' left. Resume when ready.';
        else phaseEl.textContent = 'Not started — start the clock when you begin writing.';
      }
      if (toggleEl) {
        if (rem <= 0) { toggleEl.innerHTML = icon('flag', 15) + ' Time up'; toggleEl.disabled = true; toggleEl.setAttribute('aria-label', 'Essay clock finished'); }
        else if (d.timer.running) { toggleEl.innerHTML = icon('pause', 15) + ' Pause'; toggleEl.disabled = false; toggleEl.setAttribute('aria-label', 'Pause essay clock'); }
        else { toggleEl.innerHTML = icon('play', 15) + (rem < TOTAL_SEC ? ' Resume' : ' Start clock'); toggleEl.disabled = false; toggleEl.setAttribute('aria-label', rem < TOTAL_SEC ? 'Resume essay clock' : 'Start essay clock'); }
      }
    }

    function syncWords() {
      var text = textEl.value;
      var words = countWords(text);
      if (wmBig) wmBig.textContent = words;
      if (wmFill) {
        wmFill.style.width = Math.min(100, (words / 1800) * 100) + '%';
        wmFill.classList.toggle('is-in', words >= 1350 && words <= 1650);
      }
      if (wmChip) {
        wmChip.textContent = words < 1350 ? (1350 - words) + ' to band' : words <= 1650 ? 'in target band' : (words - 1650) + ' over band';
        wmChip.className = 'chip' + (words >= 1350 && words <= 1650 ? ' chip-green' : words > 1650 ? ' chip-gold' : '');
      }
      if (wmStatus) {
        wmStatus.textContent = words === 0 ? 'Start writing — the target is about 1,500 words.'
          : words < 1350 ? 'Keep going — ' + (1350 - words) + ' more words reach the target band (1,350–1,650).'
          : words <= 1650 ? 'In the target band. Now make every paragraph earn its place.'
          : 'Over the band by ' + (words - 1650) + ' words. Trim repetition, not substance.';
      }
      if (wmParas) {
        var paras = text.split(/\n\s*\n/).filter(function (p) { return p.trim().length > 0; }).length;
        wmParas.textContent = paras ? paras + ' paragraph' + (paras === 1 ? '' : 's') + ' · about ' + Math.max(1, Math.round(words / 140)) + ' min to read aloud' : '';
      }
      var fw = root.querySelector('#essay-foot-words');
      if (fw) fw.textContent = words + ' word' + (words === 1 ? '' : 's');
    }

    function syncChecklist() {
      var boxes = root.querySelectorAll('[data-check]');
      var n = 0;
      boxes.forEach(function (b) { if (b.checked) n++; });
      if (chkCount) chkCount.textContent = n + ' of ' + boxes.length + ' ticked';
    }

    function paintHistory() {
      var el = root.querySelector('#essay-history');
      if (el) el.innerHTML = historyHtml();
    }

    function hhmm() {
      var n = new Date();
      return AEC.pad2(n.getHours()) + ':' + AEC.pad2(n.getMinutes());
    }

    function scheduleSave() {
      d.updatedAt = Date.now();
      if (saveEl) { saveEl.textContent = 'Saving…'; saveEl.classList.remove('is-saved'); }
      if (saveTimer) clearTimeout(saveTimer);
      saveTimer = setTimeout(function () {
        AEC.save();
        if (saveEl) { saveEl.textContent = 'Draft saved ' + hhmm(); saveEl.classList.add('is-saved'); }
      }, 450);
    }

    function rerender() {
      clearInterval(essayTimer);
      if (saveTimer) { clearTimeout(saveTimer); AEC.save(); }
      renderSimulator(root, null);
    }

    function toggleClock() {
      var tm = d.timer, rem = timerRemainingSec();
      if (rem <= 0) return;
      if (tm.running) { tm.remainingSec = rem; tm.running = false; tm.endsAt = null; }
      else { tm.remainingSec = rem; tm.running = true; tm.endsAt = Date.now() + rem * 1000; }
      AEC.save();
      syncClock();
    }

    function saveSnapshot() {
      d.text = textEl.value; d.title = titleEl.value;
      var words = countWords(d.text);
      if (words < 50) { AEC.toast('Write at least 50 words before saving a snapshot.', 'error'); return; }
      AEC.state.essay.history.unshift({
        id: 'e' + Date.now(), at: Date.now(), title: (d.title || '').trim() || 'Untitled essay', topicId: d.topicId || '',
        words: words, text: d.text, usedSec: Math.round(timerElapsedSec())
      });
      AEC.state.essay.history = AEC.state.essay.history.slice(0, 40);
      AEC.save();
      paintHistory();
      AEC.toast('Snapshot saved — ' + words + ' words', 'success');
    }

    function loadSnapshot(i) {
      var item = AEC.state.essay.history[i];
      if (!item) return;
      function apply() {
        d.text = item.text; d.title = item.title; d.topicId = item.topicId || '';
        d.timer = { running: false, endsAt: null, remainingSec: Math.max(60, TOTAL_SEC - (item.usedSec || 0)) };
        d.updatedAt = Date.now();
        AEC.save();
        AEC.toast('Snapshot loaded — clock reset to the time you had left.');
        rerender();
      }
      if ((d.text || '').trim() && d.text !== item.text) {
        AEC.confirm({ title: 'Replace the current draft?', message: 'Your editor text will be replaced by this snapshot. The snapshot itself stays in history.', confirmLabel: 'Load snapshot', onConfirm: apply });
      } else apply();
    }

    function deleteSnapshot(i) {
      var item = AEC.state.essay.history[i];
      if (!item) return;
      AEC.state.essay.history.splice(i, 1);
      AEC.save();
      paintHistory();
      AEC.toast('Snapshot deleted');
    }

    root.oninput = function (e) {
      if (e.target === textEl) { d.text = textEl.value; scheduleSave(); syncWords(); }
      else if (e.target === titleEl) { d.title = titleEl.value; scheduleSave(); }
    };

    root.onchange = function (e) {
      var t = e.target;
      if (t.dataset && t.dataset.check !== undefined) {
        var idx = t.dataset.check;
        if (t.checked) AEC.state.essay.checklist[idx] = 1; else delete AEC.state.essay.checklist[idx];
        AEC.save();
        syncChecklist();
        return;
      }
      if (t.id === 'essay-topic-pick') {
        d.text = textEl.value; d.title = titleEl.value;
        if (!t.value) { d.topicId = ''; AEC.save(); rerender(); return; }
        var tp = findTopic(t.value);
        if (tp) { d.topicId = tp.id; d.title = tp.title; AEC.save(); AEC.toast('Title set from the practice topic'); rerender(); }
      }
    };

    root.onclick = function (e) {
      if (e.target.closest('#clock-toggle')) { toggleClock(); return; }
      if (e.target.closest('#clock-reset')) {
        if (!d.timer.running && timerRemainingSec() >= TOTAL_SEC) return;
        AEC.confirm({ title: 'Reset the essay clock?', message: 'The clock goes back to 2:00:00. Your text is not touched.', confirmLabel: 'Reset clock', onConfirm: function () { d.timer = defaultTimer(); AEC.save(); syncClock(); } });
        return;
      }
      if (e.target.closest('#essay-snapshot') || e.target.closest('#essay-snapshot-2')) { saveSnapshot(); return; }
      if (e.target.closest('#essay-clear')) {
        AEC.confirm({
          title: 'Clear the editor?', message: 'The draft in the editor and its clock will be reset to blank. Snapshots in history are kept.',
          confirmLabel: 'Clear draft', danger: true,
          onConfirm: function () {
            AEC.state.essay.draft = { title: '', topicId: '', text: '', timer: defaultTimer(), updatedAt: 0 };
            AEC.save(); AEC.toast('Editor cleared'); rerender();
          }
        });
        return;
      }
      if (e.target.closest('#chk-reset')) {
        AEC.state.essay.checklist = {};
        AEC.save();
        root.querySelectorAll('[data-check]').forEach(function (b) { b.checked = false; });
        syncChecklist();
        return;
      }
      if (e.target.closest('[data-print]')) { window.print(); return; }
      var hl = e.target.closest('[data-hist-load]');
      if (hl) { loadSnapshot(+hl.dataset.histLoad); return; }
      var hd = e.target.closest('[data-hist-del]');
      if (hd) { deleteSnapshot(+hd.dataset.histDel); return; }
    };

    syncClock();
    syncWords();
    syncChecklist();

    var myInterval = setInterval(function () {
      var tm = d.timer;
      if (tm.running && tm.endsAt && Date.now() >= tm.endsAt) {
        tm.remainingSec = 0; tm.endsAt = null; tm.running = false;
        AEC.save();
        AEC.toast('Time is up — put the pen down and review against the checklist.', 'error');
        syncClock();
        return;
      }
      if (tm.running) syncClock();
    }, 500);
    essayTimer = myInterval;
    AEC.onLeave(function () {
      clearInterval(myInterval);
      if (saveTimer) { clearTimeout(saveTimer); AEC.save(); }
    });
  }

  /* ================================== ROUTES ================================== */

  AEC.views.essay = function (root, rest, query) {
    if (rest[0] === 'topics') return renderTopics(root);
    if (rest[0] === 'topic') return renderTopic(root, rest[1]);
    if (rest[0] === 'models') return renderModels(root);
    if (rest[0] === 'model') return renderModel(root, rest[1]);
    if (rest[0] === 'write') return renderSimulator(root, query);
    return renderGuide(root);
  };

}());
