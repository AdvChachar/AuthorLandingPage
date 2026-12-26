/* AEC Prep — curated high-yield set (149 questions).
   Practice-layer study aid only: this is NOT leaked, recalled or actual exam
   content. Selection reflects (a) the official 2025 AEC marks blueprint and
   (b) the topic pattern seen in publicly circulated (unofficial) recall
   discussions of the 6 December 2025 AEC paper — law-heavy (Elections Act 2017
   and Constitution), IQ, classical Islamiat, English usage, Pakistan Affairs
   history/geography and dated current affairs. Third-party recalls and keys are
   unreliable, so every question keeps its own verified reference.

   Loaded AFTER all question files and BEFORE notes.js / core.js. Marks matching
   question objects with q.highYield = true and exposes window.AEC_HIGH_YIELD. */
(function () {
  'use strict';

  var HIGH_YIELD_IDS = [
    /* The Elections Act, 2017 — 30 */
    "ea-02", "ea-03", "ea-05", "ea-08", "ea-09", "ea-12", "ea-13", "ea-14", "ea-19", "ea-20",
    "ea-21", "ea-23", "ea-25", "ea-27", "ea-35", "ea-42", "ea-46", "ea-55", "ea-56", "ea-57",
    "ea-60", "ea-62", "ea-85", "ea-87", "ea-97", "ea-98", "ea-106", "ea-111", "ea-113", "ea-119",

    /* Constitution of Pakistan — 27 */
    "con-03", "con-10", "con-11", "con-12", "con-17", "con-18", "con-21", "con-22", "con-24", "con-29",
    "con-32", "con-34", "con-41", "con-44", "con-45", "con-49", "con-53", "con-55", "con-57", "con-59",
    "con-64", "con-65", "con-69", "con-82", "con-84", "con-90", "con-96",

    /* Intelligence / IQ — 20 */
    "iq-03", "iq-04", "iq-08", "iq-13", "iq-17", "iq-19", "iq-25", "iq-28", "iq-30", "iq-32",
    "iq-33", "iq-40", "iq-48", "iq-60", "iq-64", "iq-65", "iq-66", "iq-72", "iq-77", "iq-85",

    /* English — 15 */
    "eng-01", "eng-03", "eng-09", "eng-11", "eng-15", "eng-19", "eng-20", "eng-27", "eng-33", "eng-38",
    "eng-44", "eng-46", "eng-60", "eng-62", "eng-65",

    /* Islamiat — 15 */
    "isl-06", "isl-07", "isl-15", "isl-20", "isl-27", "isl-30", "isl-41", "isl-47", "isl-49", "isl-54",
    "isl-59", "isl-61", "isl-67", "isl-68", "isl-72",

    /* Current Affairs — 16 */
    "ca-03", "ca-05", "ca-09", "ca-12", "ca-17", "ca-18", "ca-21", "ca-23", "ca-24", "ca-32",
    "ca-48", "ca-49", "ca-53", "ca-72", "ca-74", "ca-75",

    /* Pakistan Affairs — 14 */
    "pa-01", "pa-03", "pa-05", "pa-06", "pa-09", "pa-13", "pa-17", "pa-25", "pa-27", "pa-46",
    "pa-48", "pa-50", "pa-60", "pa-67",

    /* General Knowledge — 12 */
    "gk-01", "gk-08", "gk-12", "gk-14", "gk-27", "gk-36", "gk-38", "gk-44", "gk-56", "gk-61",
    "gk-70", "gk-74"
  ];

  var lookup = {};
  HIGH_YIELD_IDS.forEach(function (id) { lookup[id] = true; });

  var marked = 0;
  (window.AEC_QUESTIONS || []).forEach(function (q) {
    if (lookup[q.id]) { q.highYield = true; marked += 1; }
  });

  window.AEC_HIGH_YIELD = HIGH_YIELD_IDS.slice();
  window.AEC_HIGH_YIELD_COUNT = marked;
})();
