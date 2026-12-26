/* AEC Prep — Progress & Data: mastery, mistake bank, bookmarks, history, export / import / reset. */
(function () {
  'use strict';

  var AEC = window.AEC;
  var icon = AEC.icon, esc = AEC.esc;
  var LETTERS = ['A', 'B', 'C', 'D'];

  function barColor(key) { return AEC.subjectColor(key); }

  function openImportModal(root) {
    AEC.openModal({
      title: 'Import a backup',
      html: '<div class="stack"><p class="small muted">Load a backup exported from AEC Prep on this or another device. Importing <strong>replaces all current progress</strong> in this browser.</p>' +
        '<div class="field"><label for="imp-file">Choose a backup file (.json)</label><input class="input" id="imp-file" type="file" accept="application/json,.json"></div>' +
        '<div class="field"><label for="imp-text">…or paste the backup text</label><textarea class="textarea" id="imp-text" rows="7" placeholder="{ ... }" spellcheck="false"></textarea></div></div>',
      footer: '<button class="btn btn-outline" type="button" data-close-modal>Cancel</button>' +
        '<button class="btn btn-primary" type="button" id="imp-go">' + icon('upload', 16) + ' Import &amp; replace progress</button>',
      onMount: function (layer) {
        var file = layer.querySelector('#imp-file'), text = layer.querySelector('#imp-text');
        file.addEventListener('change', function () {
          var f = file.files && file.files[0];
          if (!f) return;
          var reader = new FileReader();
          reader.onload = function () { text.value = String(reader.result || ''); AEC.toast('File loaded — review it, then import.'); };
          reader.onerror = function () { AEC.toast('Could not read that file.', 'error'); };
          reader.readAsText(f);
        });
        layer.querySelector('#imp-go').addEventListener('click', function () {
          var res = AEC.importText(text.value);
          if (!res.ok) { AEC.toast(res.error, 'error'); return; }
          AEC.closeModal(true);
          AEC.toast('Backup imported — your progress has been restored.', 'success');
          AEC.updateChrome();
          renderProgress(root);
        });
      }
    });
  }

  function renderProgress(root) {
    AEC.setPage('Progress & Data', 'Mastery, mistake bank & backup');
    var s = AEC.state;
    var ov = AEC.overallStats();
    var ss = AEC.subjectStats();
    var mistakes = AEC.mistakeIds();
    var bookmarks = s.bookmarks.slice();
    var bestMock = null;
    s.mockHistory.forEach(function (m) { if (bestMock === null || m.pct > bestMock) bestMock = m.pct; });
    var activeDays = Object.keys(s.activity.days || {}).filter(function (k) { return s.activity.days[k] > 0; }).length;
    var sizeKb = Math.max(1, Math.round(JSON.stringify(s).length / 1024));
    var notesDone = Object.keys(s.notesRead || {}).length;
    var snapshots = (s.essay.history || []).length;
    var boards = (s.interview.sets || []).length;

    var html = '<div class="page-head"><div><span class="eyebrow">' + icon('progress', 15) + ' Progress &amp; Data</span>' +
      '<h2>Your preparation, measured honestly</h2>' +
      '<p class="lead">Everything here is calculated from your own answers, saved only in this browser. Export a backup regularly — clearing browser data would erase it.</p></div>' +
      '<div class="row"><button class="btn btn-primary btn-sm" type="button" id="pg-export">' + icon('download', 15) + ' Export backup</button>' +
      '<button class="btn btn-outline btn-sm" type="button" id="pg-import">' + icon('upload', 15) + ' Import backup</button>' +
      '<button class="btn btn-ghost btn-sm" type="button" id="pg-reset">' + icon('trash', 15) + ' Reset</button></div></div>';

    /* Stats */
    html += '<section class="grid g4">' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Accuracy</span><span class="stat-icon">' + icon('target', 18) + '</span></div>' +
        '<div class="stat-value">' + (ov.acc === null ? '—' : ov.acc + '%') + '</div><div class="stat-sub">' + (ov.attempts ? ov.correct + ' correct of ' + ov.attempts + ' answers' : 'No answers logged yet') + '</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Coverage</span><span class="stat-icon gold">' + icon('layers', 18) + '</span></div>' +
        '<div class="stat-value">' + ov.coverage + '%</div><div class="bar bar-thin bar-gold"><i style="width:' + ov.coverage + '%"></i></div>' +
        '<div class="stat-sub">' + ov.seen + ' of ' + ov.total + ' questions seen</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Best mock</span><span class="stat-icon">' + icon('mock', 18) + '</span></div>' +
        '<div class="stat-value">' + (bestMock === null ? '—' : bestMock + '%') + '</div><div class="stat-sub">' + s.mockHistory.length + ' mock attempt' + (s.mockHistory.length === 1 ? '' : 's') + ' · pass mark 60%</div></div>' +
      '<div class="stat-card"><div class="stat-top"><span class="stat-label">Study rhythm</span><span class="stat-icon gold">' + icon('zap', 18) + '</span></div>' +
        '<div class="stat-value">' + AEC.streak() + ' <small>day streak</small></div><div class="stat-sub">' + activeDays + ' active day' + (activeDays === 1 ? '' : 's') + ' · ' + s.activity.total + ' activities logged</div></div>' +
    '</section>';

    /* Mastery */
    html += '<section class="card"><div class="card-head"><div><h2 class="card-title">' + icon('layers', 20) + ' Subject mastery</h2>' +
      '<p class="card-sub">Coverage is the share of each bank you have seen at least once. Accuracy counts every attempt, practice and mock alike.</p></div>' +
      '<span class="chip chip-gold">' + AEC.questions.length + ' questions in bank</span></div>';
    AEC.subjects.forEach(function (sub) {
      var r = ss[sub.key], col = barColor(sub.key);
      html += '<div class="mastery-row">' +
        '<a class="mastery-name" href="#/practice?subject=' + sub.key + '" title="Practise ' + esc(sub.name) + '" style="text-decoration:none"><span class="dot" style="background:' + col + '"></span><span>' + esc(sub.name) + '</span></a>' +
        '<div class="bar"><i style="width:' + r.coverage + '%;background:' + col + '"></i></div>' +
        '<div class="mastery-num">' + r.seen + ' / ' + r.total + ' seen</div>' +
        '<div class="mastery-num" style="color:' + (r.acc === null ? 'var(--muted)' : r.acc >= 60 ? 'var(--success)' : 'var(--warn)') + ';font-weight:700">' + (r.acc === null ? '—' : r.acc + '% acc') + '</div>' +
      '</div>';
    });
    html += '</section>';

    /* Mistake bank + bookmarks */
    html += '<div class="grid g2" style="grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);align-items:start">' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('refresh', 20) + ' Mistake bank</h2>' +
      '<p class="card-sub">Questions your most recent attempt got wrong. A correct retry clears the question automatically.</p></div>' +
      (mistakes.length ? '<button class="btn btn-primary btn-sm" type="button" data-retry-mistakes>' + icon('play', 14) + ' Retry all ' + mistakes.length + '</button>' : '') + '</div>';
    if (!mistakes.length) {
      html += '<div class="empty" style="padding:22px 10px"><span class="card-icon">' + icon('check', 24) + '</span><h3>No unresolved mistakes</h3><p>Wrong answers from practice and mocks collect here until you get the same question right on a later attempt.</p></div>';
    } else {
      html += '<div class="stack-sm">' + mistakes.slice(0, 12).map(function (id) {
        var q = AEC.qById[id], st = s.qstats[id] || {};
        return '<div class="mistake-item" style="border:1px solid var(--line);border-radius:13px;background:#fffefb">' +
          '<div class="q-meta" style="margin-bottom:7px"><span class="chip" style="border-color:' + AEC.subjectColor(q.subject) + '66;color:' + AEC.subjectColor(q.subject) + '"><span class="chip-dot"></span>' + esc(AEC.subjectName(q.subject)) + '</span>' +
          '<span class="chip">' + esc(q.topic) + '</span>' + (q.curated ? '<span class="chip" title="Curated statutory/recall practice question — not official, leaked, recalled or actual exam content">Curated practice</span>' : '') + (st.wrong ? '<span class="chip chip-red">missed ' + st.wrong + '×</span>' : '') + '</div>' +
          '<div class="mistake-q">' + esc(q.q) + '</div>' +
          '<div class="mistake-ans"><strong style="color:var(--success)">Correct: ' + LETTERS[q.a] + '.</strong> ' + esc(q.o[q.a]) + '</div>' +
          '<p class="xs muted" style="margin-top:5px;line-height:1.55">' + esc(q.e) + '</p>' +
          '<div class="row between mt-2"><a class="btn btn-ghost btn-sm" href="#/practice/q/' + q.id + '">' + icon('target', 14) + ' Open question</a>' +
          '<button class="btn btn-outline btn-sm" type="button" data-resolve="' + q.id + '">' + icon('check', 14) + ' I know this now — remove</button></div></div>';
      }).join('') + '</div>';
      if (mistakes.length > 12) html += '<p class="xs muted mt-2">Showing 12 of ' + mistakes.length + '. Retry all to clear them, or remove the ones you have mastered.</p>';
    }
    html += '</div>';

    html += '<div class="stack">' +
      '<div class="card"><div class="card-head"><div><h2 class="card-title">' + icon('bookmark', 20) + ' Bookmarks</h2>' +
      '<p class="card-sub">' + (bookmarks.length ? bookmarks.length + ' question' + (bookmarks.length === 1 ? '' : 's') + ' saved for later.' : 'Questions you bookmark appear here.') + '</p></div></div>';
    if (!bookmarks.length) {
      html += '<p class="small muted">Use the bookmark button on any practice question or mock review to save it here.</p>';
    } else {
      html += '<div class="stack-sm">' + bookmarks.slice(0, 10).map(function (id) {
        var q = AEC.qById[id];
        return '<div class="row between" style="gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px dashed var(--line)">' +
          '<div style="min-width:0"><a class="strong small" style="line-height:1.4;display:block" href="#/practice/q/' + q.id + '">' + esc(q.q) + '</a>' +
          '<span class="xs muted">' + esc(AEC.subjectName(q.subject)) + ' · ' + esc(q.topic) + (q.curated ? ' · Curated practice' : '') + '</span></div>' +
          '<button class="btn btn-ghost btn-sm btn-icon" type="button" data-unbookmark="' + q.id + '" aria-label="Remove bookmark">' + icon('x', 15) + '</button></div>';
      }).join('') + '</div>';
      if (bookmarks.length > 10) html += '<p class="xs muted mt-2">Showing 10 of ' + bookmarks.length + '.</p>';
    }
    html += '</div>';

    html += '<div class="card card-pad-sm"><h3 class="card-title" style="font-size:.98rem">' + icon('essay', 18) + ' Essay &amp; interview practice</h3>' +
      '<div class="grid g2 mt-2" style="gap:10px">' +
      '<div class="snap-item"><small>Essay snapshots</small><b>' + snapshots + '</b><span class="xs muted">' + ((s.essay.draft && s.essay.draft.text || '').trim() ? 'draft in progress saved' : 'no live draft') + '</span></div>' +
      '<div class="snap-item"><small>Mock boards</small><b>' + boards + '</b><span class="xs muted">' + (boards ? 'best ' + Math.max.apply(null, s.interview.sets.map(function (x) { return x.pct; })) + '%' : 'none attempted yet') + '</span></div>' +
      '<div class="snap-item"><small>Notes reviewed</small><b>' + notesDone + '</b><span class="xs muted">sections + final sheet</span></div>' +
      '<div class="snap-item"><small>Questions ready</small><b>' + (s.interview.ready || []).length + '</b><span class="xs muted">interview answers</span></div>' +
      '</div></div>' +
    '</div></div>';

    /* Mock history */
    if (s.mockHistory.length) {
      html += '<section class="card"><div class="card-head"><div><h2 class="card-title">' + icon('mock', 20) + ' Mock history</h2>' +
        '<p class="card-sub">Every full and subject mock, newest first. ' + s.mockHistory.length + ' recorded.</p></div></div>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Paper</th><th class="num">Correct</th><th class="num">Percent</th><th>Result</th><th class="num">Time used</th></tr></thead><tbody>' +
        s.mockHistory.slice(0, 15).map(function (m) {
          return '<tr><td>' + AEC.fmtDate(m.at) + '</td><td>' + esc(m.mode === 'full' ? 'Full mock' : AEC.subjectName(m.subject) + ' mock') + '</td>' +
            '<td class="num">' + m.correct + ' / ' + m.total + '</td><td class="num"><strong>' + m.pct + '%</strong></td>' +
            '<td><span class="chip ' + (m.pass ? 'badge-pass' : 'badge-fail') + '">' + (m.pass ? 'Pass' : 'Below 60%') + '</span></td>' +
            '<td class="num">' + AEC.fmtClock(m.usedSec || 0, true) + '</td></tr>';
        }).join('') + '</tbody></table></div></section>';
    }

    /* Practice history */
    if (s.practiceHistory.length) {
      html += '<section class="card"><div class="card-head"><div><h2 class="card-title">' + icon('target', 20) + ' Practice history</h2>' +
        '<p class="card-sub">Your latest ' + Math.min(10, s.practiceHistory.length) + ' completed practice sets.</p></div></div>' +
        '<div class="table-wrap"><table class="table"><thead><tr><th>Date</th><th>Set</th><th class="num">Correct</th><th class="num">Wrong</th><th class="num">Skipped</th><th class="num">Score</th></tr></thead><tbody>' +
        s.practiceHistory.slice(0, 10).map(function (p) {
          return '<tr><td>' + AEC.fmtDate(p.at) + '</td><td>' + esc(p.title) + '</td><td class="num">' + p.correct + '</td><td class="num">' + p.wrong + '</td>' +
            '<td class="num">' + p.skipped + '</td><td class="num"><strong>' + p.pct + '%</strong></td></tr>';
        }).join('') + '</tbody></table></div></section>';
    }

    /* Data card */
    html += '<section class="card card-gold"><div class="card-head"><div><h2 class="card-title">' + icon('shield', 20) + ' Your data &amp; backups</h2>' +
      '<p class="card-sub">AEC Prep has no account and no server. Everything lives in this browser’s localStorage (about ' + sizeKb + ' KB used).</p></div></div>' +
      '<div class="data-grid">' +
        '<div class="snap-item" style="background:#fffdf7"><small>Export</small><b>Download a .json backup</b><span>Move progress to another browser or keep a safe copy. Backups are plain JSON — do not share them if your draft essays are private.</span>' +
          '<div class="row mt-2"><button class="btn btn-primary btn-sm" type="button" data-export>' + icon('download', 14) + ' Export backup</button></div></div>' +
        '<div class="snap-item" style="background:#fffdf7"><small>Import</small><b>Restore from a backup</b><span>Importing replaces all current stats, drafts, history and settings in this browser.</span>' +
          '<div class="row mt-2"><button class="btn btn-outline btn-sm" type="button" data-import>' + icon('upload', 14) + ' Import backup</button></div></div>' +
        '<div class="snap-item" style="background:#fffdf7"><small>Reset</small><b>Start from zero</b><span>Deletes every stat, draft, snapshot and score stored in this browser. This cannot be undone.</span>' +
          '<div class="row mt-2"><button class="btn btn-danger-soft btn-sm" type="button" data-reset>' + icon('trash', 14) + ' Reset all progress</button></div></div>' +
      '</div></section>';

    root.innerHTML = html;

    root.onclick = function (e) {
      if (e.target.closest('#pg-export') || e.target.closest('[data-export]')) {
        AEC.exportDownload();
        AEC.toast('Backup downloaded — keep it somewhere safe.', 'success');
        return;
      }
      if (e.target.closest('#pg-import') || e.target.closest('[data-import]')) { openImportModal(root); return; }
      if (e.target.closest('#pg-reset') || e.target.closest('[data-reset]')) {
        AEC.confirm({
          title: 'Reset all progress?',
          html: '<p>This permanently deletes every question stat, mock result, essay draft and snapshot, interview score, note review, bookmark and preference stored in this browser.</p>' +
            '<p class="small muted" style="margin-top:8px">Export a backup first if you might want the data back.</p>',
          confirmLabel: 'Delete everything', danger: true,
          onConfirm: function () {
            AEC.resetAll();
            AEC.updateChrome();
            AEC.toast('All progress has been reset');
            renderProgress(root);
          }
        });
        return;
      }
      if (e.target.closest('[data-retry-mistakes]')) {
        AEC.startPracticeWithIds(AEC.mistakeIds(), 'Mistake bank retry');
        return;
      }
      var rs = e.target.closest('[data-resolve]');
      if (rs) {
        AEC.removeQStat(rs.dataset.resolve);
        AEC.toast('Removed from the mistake bank');
        renderProgress(root);
        return;
      }
      var ub = e.target.closest('[data-unbookmark]');
      if (ub) {
        AEC.toggleBookmark(ub.dataset.unbookmark);
        AEC.toast('Bookmark removed');
        renderProgress(root);
      }
    };
  }

  AEC.views.progress = renderProgress;
})();
