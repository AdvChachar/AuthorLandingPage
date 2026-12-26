/* AEC Prep — application boot: load state, bind chrome, start the hash router. */
(function () {
  'use strict';

  var AEC = window.AEC;

  function boot() {
    var root = document.getElementById('view');
    if (!AEC || !AEC.views || !AEC.views.dashboard) {
      if (root) root.innerHTML = '<div class="card"><h2 class="card-title">AEC Prep could not start</h2><p class="mt-2">One of the app scripts failed to load. Make sure the whole <code>aec-prep</code> folder was copied intact and reload the page.</p></div>';
      return;
    }

    AEC.loadState();
    AEC.bindChrome();

    if (!AEC.questions.length) {
      if (root) root.innerHTML = '<div class="card"><h2 class="card-title">Question bank missing</h2><p class="mt-2">The data files in <code>data/questions/</code> did not load. Re-copy the folder and reload.</p></div>';
      return;
    }

    AEC.startRouter();

    if (AEC.state.activity.total === 0) {
      var shown = false;
      try {
        shown = window.sessionStorage.getItem('aecPrep.welcomed') === '1';
        window.sessionStorage.setItem('aecPrep.welcomed', '1');
      } catch (e) { /* storage may be unavailable — show once per load */ }
      if (!shown) {
        setTimeout(function () {
          AEC.toast('Welcome. Start with the Exam Brief, then sit a diagnostic mock.');
        }, 700);
      }
    }

    // Keep the storage banner accurate if storage fails mid-session.
    window.addEventListener('storage', function (e) {
      if (e.key === AEC.storageKey) {
        AEC.loadState();
        AEC.updateChrome();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
