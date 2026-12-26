# AEC Prep — Assistant Election Commissioner (BS-17) Study Studio

**Created by Mr. CHACHAR.**

An offline-capable study app for the **Election Commission of Pakistan (ECP) Assistant Election Commissioner (BS-17)** recruitment. It brings the official exam brief, high-yield notes, **1,000 practice MCQs** (703 core + 246 curated-practice additions + 51 original additions; 149 core questions are tagged high-yield), full and subject mock exams, an English essay lab, and a 65-question interview room into one static folder that runs by double-clicking `index.html` — or from its hosted link.

- **Live beta (GitHub Pages):** **https://advchachar.github.io/aec-prep/** — hosted from `AdvChachar/advchachar.github.io` in the `aec-prep/` folder. Open it on a laptop or phone; no install or sign-up.
- **No installation, no server build step.** Everything is plain HTML, CSS and JavaScript in this folder, so it can also be copied and run offline.
- **No account, no tracking, no network calls.** Your progress stays in this browser's `localStorage`.
- **Independent study aid.** Not an official ECP publication. Always re-check the official notices linked in the app before relying on a date, eligibility rule or syllabus line.

Content and official status checked: **26 December 2026**.

---

## 1. Quick start

**Hosted (recommended for beta testers and phones):** open **https://advchachar.github.io/aec-prep/** in Chrome, Edge, Firefox or Safari. The first load needs internet; after that the loaded app makes no network calls. Progress stays in that browser on that device.

**Local / offline:** download or copy this `aec-prep` folder, keep it together, and open `index.html` in a modern browser. That needs no internet at all.

1. Use the left navigation (or the menu button on a small screen) to move between sections.
2. Press **Ctrl + K** (or click the search box) to search notes, MCQs, essay topics, model essays and interview questions from anywhere. **Esc** closes the dialog.

> **Keep the folder together.** `index.html` loads the `css/`, `js/`, `data/` and `reference/` folders by relative path. If you move the app, move the whole `aec-prep` folder. For the hosted copy, push changes to the `aec-prep/` folder in `AdvChachar/advchachar.github.io` on `main`; Pages publishes it automatically.

For a real phone-sized view, open it on the device itself or use your browser's device toolbar; the layout collapses to a single column, turns the sidebar into an off-canvas drawer and moves the mock palette above the question.

---

## 2. The 2026 vacancy at a glance

These are the official 2026 advertisement facts recorded in the app (source: ECP Online Recruitment System, Job ID **B-2026-010**, portal job `221`, seen 26 Dec 2026):

| Item | Detail |
|---|---|
| Post | Assistant Election Commissioner, regular post, **BS-17** |
| Total posts | **14**, all advertised against **Balochistan domicile** |
| Quota split | Open Merit **12** · Female **1** · Non-Muslim (Minority) **1** |
| Age | **18–35 years**, with upper-age relaxation under the 1993 Rules |
| Place of posting | Anywhere in Pakistan |
| Last date to apply | **31 December 2026** |
| How to apply | Online only through the ECP Online Recruitment System — `jobs.ecp.gov.pk` |
| Other conditions | No TA/DA; only shortlisted candidates are called; hand-delivered applications are not entertained; government employees apply through proper channel; original degree and documents are required at the interview stage |

**What is not yet known (as of 26 December 2026):** ECP has not published a **test date, test pattern, 2026 syllabus, or testing agency** for this vacancy. The application page notes are the only current official instruction.

Two live legal threads are flagged inside the app rather than silently baked into answers:

- **Elections (Amendment) Bill, 2026** — passed by the National Assembly; still pending in the Senate / Senate Standing Committee as of early December 2026. It is **not law**; questions based on the Elections Act 2017 use the Act as modified up to 5 August 2023.
- **27th Amendment (2025)** — in force (assent 13 November 2025); established the Federal Constitutional Court. It is treated as current law.

---

## 3. Exam blueprint the app follows

No 2026 syllabus exists yet, so the app uses the **latest official AEC syllabus (2025 cycle)** as its working blueprint and labels it as such throughout.

### MCQ screening test — 100 marks, 60% to pass

| Subject | Official marks | Core | Curated additions | Original additions | Practice bank |
|---|---:|---:|---:|---:|---:|
| English | 10 | 80 | 11 | 6 | 97 |
| Islamiat | 10 | 80 | 7 | 6 | 93 |
| Current Affairs | 10 | 75 | 5 | 6 | 86 |
| Pakistan Affairs | 10 | 80 | 11 | 6 | 97 |
| General Knowledge | 10 | 80 | 8 | 6 | 94 |
| Intelligence / IQ | 15 | 85 | 10 | 8 | 103 |
| Constitution of Pakistan | 15 | 103 | 9 | 6 | 118 |
| The Elections Act, 2017 | 20 | 120 | 185 | 7 | 312 |
| **Total** | **100** | **703** | **246** | **51** | **1,000** |

### Second phase — English essay

Per the official 2025 syllabus and the Policy Instructions for shortlisted candidates:

- **Ten** topics are given; write an essay of about **1,500 words** on **one**.
- **Two hours** are allowed; **50% marks** are required to qualify.
- Assessment covers comprehensive, logically sequenced, research-based knowledge, and articulation, expression and English style.

### Selection route in the 2025 cycle (for reference)

- Candidates scoring **60%** in the MCQ paper qualify.
- **15 candidates per seat** were called for the essay on MCQ marks; **5 candidates per seat** were called for the interview on cumulative MCQ + essay marks, subject to at least **50% in the essay**.
- Grace marks were allowed on questions **Q59 and Q99** in that cycle.
- The 2026 advertisement only says shortlisted candidates will be called for test/interview — check the future 2026 notice for any change in these ratios or weights.

The app's **Exam Brief** explains each of these points with links to the archived official PDFs. Where the official documents are silent (for example, the test duration), the app says so instead of inventing a rule.

---

## 4. What is inside

| Section | What you can do |
|---|---|
| **Dashboard** | Daily goal, streak, accuracy, coverage, next-step checklist, countdown to the 31 Dec 2026 application deadline, 2026 watch-list, syllabus blueprint with your mastery per subject. |
| **Exam Brief** | Official 2026 vacancy snapshot, eligibility table, full syllabus and essay rules, selection process, timeline, updates log, official-vs-practice comparison, and the five archived official PDFs / source links. Tabs: Snapshot, Eligibility, Syllabus, Process, Timeline, Updates, Official view, Sources. |
| **Learn** | 44 high-yield note sections across all eight subjects (with a "mark as reviewed" tracker), a dated **Current Affairs tracker (Jan–Dec 2026)**, and a **Final 48-hour revision sheet**. Notes show in-page contents, traps to avoid, related MCQs and a "read" toggle. |
| **MCQ Practice** | 1,000 questions (703 core + 246 curated-practice additions + 51 original additions) with instant marking, an explanation and a reference for every question. Choose Mixed, **High-yield** (the curated 149-question most-probable core set), One subject, Unseen only, Mistake bank, Bookmarked, or Recall drill; narrow by subject, topic, difficulty and style; pick 5–50 questions. Curated additions carry a **Curated practice** chip (with an official-vs-practice tooltip) wherever they appear; High-yield questions carry a ★ High-yield chip. The 51 later original additions are standard practice rows and are not labelled curated or high-yield. Every attempt updates accuracy, coverage and the mistake bank. Wrong answers stay in the mistake bank until you get the same question right on a later attempt. Bookmark any question; open any question directly in a spotlight view. |
| **Mock Exam** | **Full mock:** 100 questions in 100 minutes, assembled to the exact 10/10/10/10/10/15/15/20 subject split, 60% pass mark. **Subject mocks:** 8 papers matching each subject's share. No feedback until you submit; pause and exit keeps your answers and remaining time and you resume from the Mock Exam page; the paper auto-submits at zero; submit early with a confirmation. Results show a score ring, subject breakdown, weak areas, a "Show only wrong" filter, full explanations and a one-click retry of the questions you missed. |
| **Essay Lab** | Writing guide (official rules, 5-band rubric, time plan, paragraph structure, phrase bank, traps, 12-point final checklist), **12 fully planned practice topics** (hook, thesis, outline, evidence, counterargument, pitfalls, keywords), **2 annotated model essays**, and a **writing simulator**: 2-hour clock (start/pause/reset, survives reload), live word count with a 1,350–1,650 target band, paragraph count, autosave, snapshots you can load or delete, a persisted checklist and a print-friendly draft. |
| **Interview Room** | Preparation overview (what ECP has and has not said, STAR + L framework, method, pitfalls, questions to ask the board, final-week plan), a searchable/filterable **65-question bank** with approach, sample answer skeletons, pitfalls and follow-ups; mark questions "ready"; **6 themed mock boards** of 8 questions each with a 2-minute-per-question timer, reveal, 0–5 self-scoring, notes and a saved score summary. |
| **Progress & Data** | Accuracy, coverage, best mock, streak, subject mastery bars, mistake bank with resolve/retry, bookmarks, essay & interview activity, mock and practice history, plus **Export backup (.json)**, **Import backup**, and **Reset all progress**. |
| **Global search** | Instant search across pages, 44 note sections, 1,000 MCQs (including options, explanations and High-yield / Curated practice labels), 12 essay topics, 2 model essays and 65 interview questions — about 1,134 indexed items. |

### Content counts

- **1,000 MCQs**: 312 The Elections Act 2017, 118 Constitution of Pakistan, 103 IQ, 97 English, 97 Pakistan Affairs, 94 General Knowledge, 93 Islamiat and 86 Current Affairs. The **core bank is 703 questions** (666 practice-style, 37 recall) with balanced answer positions. The other **297 are post-core additions**: 246 curated-practice additions imported from three audited sets (161 Elections Act HY41, 76 High-Probability across all eight subjects, and 9 repeat-pattern), each carrying `curated: true` and a `curatedSet` label; plus **51 original additions** written for this app (6 English, 6 Islamiat, 6 Current Affairs, 6 Pakistan Affairs, 6 General Knowledge, 8 IQ, 6 Constitution, 7 Elections Act) that carry no curated or high-yield flag. **149 core questions are curated as high-yield** (30 Elections Act, 27 Constitution, 20 IQ, 16 Current Affairs, 15 English, 15 Islamiat, 14 Pakistan Affairs, 12 General Knowledge); neither the curated additions nor the 51 later original additions are part of that high-yield list.
- **44 note sections** + a current-affairs tracker + a final revision sheet.
- **12 essay topics**, **2 annotated model essays** (about 1,060 and 940 words — deliberately shorter than the exam's 1,500, with a note in the app telling you what to add), **5-band rubric**, **12-point checklist**.
- **65 interview questions** in 6 categories, **6 mock boards** (8 questions each), **4-band score guide**.
- **5 archived official PDFs** in `reference/`.

---

## 5. Official facts vs practice content

The app keeps a bright line between the two, and the Exam Brief has a dedicated **Official vs practice** table.

| Official (from ECP documents) | Practice / study design (this app) |
|---|---|
| 2026 vacancy: 14 posts, Balochistan domicile quotas, age 18–35, apply online by 31 Dec 2026 | Study plan, countdown and next-step checklist |
| 2025 syllabus: eight subjects, 100 marks, 60% pass; essay 1,500 words, 2 hours, 10 topics, 50% to qualify | 100-question / 100-minute full mock timer; 100 MCQs at one mark each (the syllabus fixes marks, not question count or duration) |
| Syllabus names subjects only; ECP publishes no topic list, model paper or past paper | Topic tags, notes, explanations, references, model essays and interview questions are original practice material written for this app; the 246 curated-practice additions are labelled, the 51 later original additions are unlabelled practice rows, and all remain practice-only |
| 2025 public notice: 15 candidates/seat for essay, 5/seat for interview on cumulative marks; grace marks Q59/Q99 | Mock boards, score bands and "ready" tracking are self-assessment tools, not board scoring |
| Constitution and Elections Act text as published | References point to specific Articles/sections; where the Elections (Amendment) Bill 2026 may change the law, the app says it is pending |

Nothing in the question bank is presented as a leaked, recalled or actual exam paper. The **Curated practice** chip marks third-party statutory/recall/repeat-pattern practice sets that were audited, de-duplicated and corrected before import; they are not official ECP material. **High-yield** tagging is a separate practice-layer study aid derived from the official marks blueprint and the recalled topic pattern in §6; it is not an official ECP shortlist or a prediction of the 2026 paper.

---

## 6. Recalled 6 December 2025 paper — pattern analysis (unofficial)

**Read this first.** ECP does **not** publish past papers or answer keys for the AEC test. What circulates publicly for the 6 December 2025 paper is a patchwork of **candidate recollections** and third-party prep compilations and videos. Those recalls are unofficial, incomplete, inconsistent between sources and sometimes factually unreliable, and third-party answer keys circulating with them contain errors. The 703-question core bank and its 149-question high-yield layer were written independently for this app. Nothing here is presented as a leaked, recalled or actual exam question. The 246 curated-practice additions imported later are labelled **Curated practice**; the 9-question repeat-pattern subset is third-party practice material, not a record of actual ECP questions. The final 51 original additions are ordinary practice rows with no curated label.

The recall material was used only as a **signal for topic weight and question style** for the core bank. Every core question was written independently, and every fact was checked against a primary source: the official 2025 AEC syllabus and public notice, the consolidated Constitution (2026 text, including the 26th and 27th Amendments), the Elections Act 2017 as modified to 5 August 2023, and dated official or reputable news records for current affairs. No third-party answer key was trusted; where a recall was vague or sources disagreed, it contributed at most a topic hint. The recall posts themselves are not archived in `reference/` because no authoritative or stable version exists. The curated additions were separately audited against the same statutes and standard subject references, de-duplicated and corrected before import; they remain practice-layer study aids only.

### What the recalls suggest about the paper

| Subject | Official marks (2025) | What recalled candidates most often mention | Practice bank | High-yield |
|---|---:|---|---:|---:|
| The Elections Act, 2017 | 20 | Section numbers and clock-driven limits: poll void, Election Programme, nominations and withdrawal, polling stations, counting and recount, election expenses, corrupt and illegal practices, offences, parties, symbols | 312 | 30 |
| Constitution of Pakistan | 15 | Article-to-topic recall: fundamental rights, President and Parliament, Senate, Prime Minister and Governors, judiciary and the Federal Constitutional Court, ECP, finance, amendments | 118 | 27 |
| Intelligence / IQ | 15 | Number and letter series, coding, directions, blood relations, ages, averages, time and work, trains, clocks, ranking, cube cuts, syllogism | 103 | 20 |
| English | 10 | Synonyms and antonyms, analogies, idioms, spelling, preposition and grammar usage | 97 | 15 |
| Islamiat | 10 | Quran facts, Seerah chronology, caliphate, Islamic history and reform movements | 93 | 15 |
| Current Affairs | 10 | 2024–2026 sports, awards, summits, elections and Pakistan-related developments | 86 | 16 |
| Pakistan Affairs | 10 | Freedom Movement milestones, constitutions, geography, defence and "firsts" | 97 | 14 |
| General Knowledge | 10 | Everyday science, human body, world geography, international organisations and headquarters | 94 | 12 |
| **Total** | **100** | | **1,000** | **149** |

`Practice bank` is the final total after all curated additions and the 51 later original additions below; `High-yield` counts only the original 149-question curated core layer.

### How the bank was expanded (398 → 703)

- **+305 new questions**, all in original wording: English 45 → 80, Islamiat 45 → 80, Current Affairs 45 → 75, Pakistan Affairs 45 → 80, General Knowledge 45 → 80, IQ 45 → 85, Constitution 58 → 103, Elections Act 70 → 120. The law subjects and IQ gained the most, matching the 35 marks they carry in the official blueprint and their heavy share of the recalled paper.
- **High-yield set (149 questions)** — the `High-yield` scope in MCQ Practice, the ★ chip on question cards and the `highYield` flag set in `data/questions/high-yield.js`. Selection favours core statutory figures, frequently tested Articles and amendments, classic Islamiat and Pakistan Affairs facts, recurring English usage and IQ types, and 2025–2026 current affairs. It is a revision priority list, not a claim about what will be asked.
- **Statute-accurate answer and reference for every law question.** Where the pending Elections (Amendment) Bill 2026 could change an answer, the question follows the Act in force (as modified up to 5 August 2023) and the explanation says the bill is pending. The 27th Amendment is treated as current law.
- **Balanced answer keys.** Options were rotated (correct answer text unchanged) so that A–D each hold roughly a quarter of answers in every file; there is no letter-of-the-day bias to exploit.
- **Recalls used for pattern, not authority.** Topic frequency was the only thing taken from recall discussions; every correct option and explanation stands on its own cited source.

### Curated additions (703 → 949)

Three audited curated-practice sets were imported on 26 December 2026. All 246 rows carry `curated: true` and a `curatedSet` value, display a **Curated practice** label (a chip on question cards and mistake rows; text in review rows), and are excluded from the 149-question high-yield list unless individually promoted later.

- **HY41 Elections Act set — 161 rows.** From 180 source rows, 19 duplicates of existing core questions were removed (`h41-ea-013, 015, 031, 069, 071, 081, 098, 108, 114, 115, 131, 132, 135, 139, 142, 143, 166, 172, 173`); no HY41↔HY41 duplicates were found. IDs stay `h41-ea-###`; the source `conceptId` is preserved. `h41-ea-036` keeps its Supreme Court answer under section 9(5) as in force, with the pending Elections (Amendment) Bill 2026 flagged as not law.
- **High-Probability set — 76 rows.** Imported once from `master-high-probability.json`; duplicate copies in `high-probability/` and `by-subject/` were not imported. 41 of 117 rows were excluded: 34 duplicates of core questions; `ea-103` (duplicates HY41 `h41-ea-020`), `con-112` (incorrect Article 222 citation and overlap with `ca-110`), `con-115` (obsolete after the 27th Amendment omitted Article 184); and four date-sensitive current-affairs rows (`ca-103`, `ca-104`, `ca-105`, `ca-108`). Every imported ID is prefixed `hp-` (all 20 surviving source-ID collisions with core questions are eliminated by the prefix). `hp-con-105` is corrected to cite **Article 95(2)** — not 95(3) — in both explanation and reference; the answer "Three days" is unchanged.
- **Repeat-pattern set — 9 rows.** From 16 source rows, 6 core duplicates (`rep-gk-001`, `rep-con-002`, `rep-con-003`, `rep-con-004`, `rep-con-005`, `rep-isl-002`) and `rep-ea-002` (duplicate of High-Probability `ea-106`) were excluded. IDs stay `rep-…`. These are third-party repeat-pattern practice drills, not official ECP past papers.
- **Total:** 703 core + 161 HY41 + 76 High-Probability + 9 Repeat = **949 MCQs**. The generated English, General Knowledge and IQ banks (1,000 each) were not imported.

### Original additions (949 → 1,000)

Fifty-one further questions were written for this app on 26 December 2026. They are ordinary practice rows: unlike the 246 curated-practice additions, they carry no `curated` or `curatedSet` field, display no **Curated practice** chip, and are not added to the 149-question high-yield list. Each has four distinct options, an explanation and a reference; their answer positions are balanced (13 / 13 / 13 / 12 across A–D).

| Subject | Added | Coverage | Final total |
|---|---:|---|---:|
| English | 6 | synonym and antonym, preposition (“promoted to”), future perfect continuous, passive voice, one-word substitution (“polyglot”) | 97 |
| Islamiat | 6 | Surah Muhammad, Battle of Hunayn, eight Zakat categories (9:60), Sunnah as a source of law, Muharram, Abu Hurairah as the most prolific narrator | 93 |
| Current Affairs | 6 | BRICS and Indonesia, D-8, ADB, FATF, COP28, ICJ | 86 |
| Pakistan Affairs | 6 | Round Table Conferences, Simla Conference 1945, Direct Action Day, Legal Framework Order 1970, first State Bank Governor, Shandur Pass | 97 |
| General Knowledge | 6 | largest freshwater lake, stapes, oxygen in the Earth's crust, human chromosomes, NATO HQ, largest peninsula | 94 |
| Intelligence / IQ | 8 | number series, ages, letter series, coding, blood relations, direction sense, clocks, pipes and cisterns | 103 |
| Constitution of Pakistan | 6 | Arts 6(2A), 16, 43(2), 45, 188 and 203D(1) | 118 |
| The Elections Act, 2017 | 7 | ss. 81(2), 82, 87(1), 89, 100, 142(1) and 143(1) | 312 |
| **Total** | **51** | | **1,000** |

The statutory rows follow the consolidated Constitution (2026, including the 27th Amendment) and the Elections Act, 2017 as modified to 5 August 2023; other facts follow the dated notes frozen at 26 December 2026 and the new file is `data/questions/additions-51.js`. The generated English, General Knowledge and IQ banks (1,000 each) mentioned earlier were still not imported.

> **For the 2026 cycle:** no test notice, pattern or syllabus has been published yet. The official 2025 syllabus marks remain the planning backbone, and this analysis is a study-priority guide only.

---

## 7. Your data and privacy

- All state is saved under one `localStorage` key: **`aecPrep.v1`**.
- It contains: profile name and daily goal, seen questions, per-question stats, bookmarks, mock history and last result, any unfinished mock draft, practice history, essay draft / snapshots / checklist, interview stats / ready list / board attempts, note review ticks, and activity counts.
- There is no server, no analytics and no outbound request. The app works from `file://`.
- **Progress lives in one browser profile on one device.** Clearing site data, "clear browsing data", private/incognito windows that are closed, or a different browser will not show your old progress.
- **Export a backup** from Progress & Data (or the top of that page) before clearing anything. Backups are plain JSON; importing one **replaces** all current progress in that browser. Backups include essay drafts, so store them somewhere private if you would not share your writing.
- **Reset all progress** wipes everything in the app's storage and cannot be undone.
- If storage is blocked (strict privacy settings, quota), a banner appears at the top: you can keep studying, but nothing will be saved between visits.
- Browser storage is shared per origin: open the app from the same path/browser profile you used before to see the same progress. Opening it in another browser or after moving the folder to a different location may give you a fresh, empty start.

---

## 8. Sources and verification

All official facts in the app were checked on **26 December 2026**. The primary documents are archived in [`reference/`](reference/) so the app remains verifiable offline:

| File | What it is |
|---|---|
| `reference/AEC_Syllabus_2025.pdf` | Official AEC syllabus — subjects, marks, essay rules, qualifying marks |
| `reference/AEC_Public_Notice_2025-12-11.pdf` | Public notice — passing criteria, review/grace marks, shortlisting ratios |
| `reference/AEC_Essay_Policy_Instructions.pdf` | Policy instructions for shortlisted candidates — second phase (essay) |
| `reference/Constitution_of_Pakistan_consolidated_2026.pdf` | Consolidated official Constitution text used for Article references |
| `reference/Elections_Act_2017_as_modified_2023-08-05.pdf` | Elections Act, 2017 (as modified up to 5 August 2023) from ECP |

Primary links (also clickable inside the Exam Brief → Sources tab):

- Vacancy: `https://jobs.ecp.gov.pk/Home/JobDetails?JobID=221`
- ECP portal: `https://ecp.gov.pk/`
- Syllabus page: `https://ecp.gov.pk/syllabus-for-the-post-of-assistant-election-commissioner-aec`
- Syllabus PDF: `https://jobs.ecp.gov.pk/uploads/AEC_Syllabus_2025.pdf`
- Public notice PDF: `https://jobs.ecp.gov.pk/uploads/AEC_Public_Notice_11122025.pdf`
- Essay policy PDF: `https://jobs.ecp.gov.pk/uploads/POLICY_INSTRUCTIONS_AEC.pdf`
- Election laws: `https://ecp.gov.pk/election-laws`

Web Archive copies of the PDFs are also listed in the app in case an ECP link is moved or updated.

**If ECP publishes a 2026 test notice, pattern or syllabus, that notice overrides everything here.** To update the app without touching the code, edit `data/exam.js` (facts, syllabus, updates, sources); for content edits see the file map below.

---

## 9. Suggested way to use it

There is no announced test date yet, so the app is built for an open-ended cycle with a hard application deadline of **31 December 2026**:

1. **This week** — Open Exam Brief → Snapshot and Official view. Check your eligibility and apply online before 31 December 2026 if you have not already. Read the Essay guide's official rules.
2. **Take a diagnostic** — Sit one full mock early (Mock Exam → Start full mock). Do not study first; use the result to see which of the eight papers are weakest.
3. **Daily practice** — Do a 10–20 question mixed or subject set; when time is short, drill the **High-yield** scope. Clear the mistake bank by retrying wrong answers rather than just reading them. Read one note section and tick it as reviewed.
4. **Every week** — One full or subject mock under the timer. For weak subjects, drill one subject, then one topic.
5. **English essay** — Read the guide, outline two topics, then write at least one timed 1,500-word essay in the simulator. Use the 12-point checklist before saving a snapshot.
6. **Interview** — Once MCQs and the essay feel stable, mark questions as "ready" and run a mock board aloud. Record yourself if possible and score honestly with the 4-band guide.
7. **Last 48 hours** — Use Learn → Final revision, your mistake bank, bookmarks and mock explanations. Back up your data before the exam in case you switch devices.

The dashboard's five "next steps" mirror this route and tick themselves off automatically as you use the app.

---

## 10. Project structure

```
aec-prep/
├─ index.html                 App shell, sidebar, topbar, script tags (classic scripts, no modules)
├─ README.md                  This file
├─ BETA-TEST.md               Copy-paste invite and tester checklist
├─ css/
│  └─ styles.css              All styling: theme, layout, responsive breakpoints, print styles
├─ js/
│  ├─ icons.js                ~50 inline SVG icons (window.AEC_ICONS)
│  ├─ core.js                 Helpers, state + localStorage, router, search index, modals, toasts, chrome
│  ├─ views-core.js           Dashboard, Exam Brief, Learn (notes, tracker, final revision)
│  ├─ views-practice.js       Practice setup (incl. High-yield scope), practice runner/summary, question spotlight, mock engine
│  ├─ views-essay.js          Essay guide, topics, model essays, writing simulator
│  ├─ views-interview.js      Interview overview, question bank, mock boards (runner + results)
│  ├─ views-progress.js       Progress & Data: mastery, mistake bank, bookmarks, export/import/reset
│  └─ app.js                  Boot sequence, load state, bind chrome, start router, welcome toast
├─ data/
│  ├─ exam.js                 2026 vacancy, eligibility, syllabus, blueprint, timeline, updates, sources
│  ├─ notes.js                Notes for 8 subjects + current affairs tracker + final revision sheet
│  ├─ essays.js               Essay rubric, time plan, structure, phrases, traps, checklist, topics, models
│  ├─ interview.js            Categories, overview, 65-question bank, score guide, 6 mock sets
│  └─ questions/
│     ├─ english.js (80) · islamiat.js (80) · current-affairs.js (75)
│     ├─ pakistan-affairs.js (80) · general-knowledge.js (80) · iq.js (85)
│     ├─ constitution.js (103) · elections-act.js (120)
│     ├─ curated-hy41.js (161) · curated-hp.js (76) · curated-rep.js (9)
│     ├─ additions-51.js (51 original additions, no curated flag)
│     └─ high-yield.js        Tags 149 core IDs with q.highYield (window.AEC_HIGH_YIELD)
└─ reference/                 5 official PDFs (see §8)
```

### How it works

- Every view is a plain function registered on `AEC.views` and reached by a hash route (`#/dashboard`, `#/brief`, `#/learn/english`, `#/practice`, `#/mock`, `#/essay`, `#/interview`, `#/progress`, …). A hash route means the app works from `file://` and survives reloads.
- Scripts are classic `<script>` tags loaded in dependency order from `index.html`; there is **no build step, bundler, CDN or fetch call**.
- State is read once at boot (`AEC.loadState()`), hydrated defensively over defaults, and saved with `AEC.save()` after meaningful actions.
- `js/core.js` exposes the `AEC` namespace used by the view files (`AEC.state`, `AEC.save`, `AEC.questions`, `AEC.icon`, `AEC.go`, `AEC.toast`, `AEC.confirm`, …).

### Updating content

- **Question shape:** `{ id, subject, topic, difficulty (1–3), type: "recall" | "practice", q, o: [4 options], a: answer index 0–3, e: explanation, ref: reference, highYield?: true, curated?: true, curatedSet?: "hy41" | "hp" | "rep", conceptId?: string }`. IDs must stay unique (e.g. `con-59`; imported High-Probability IDs are prefixed `hp-`). Core questions live in their subject files; curated-practice additions live in the three `curated-*.js` files; the 51 later original additions live in `additions-51.js`. Counts and mock pools adjust automatically from the arrays. Keep the four options distinct and vary the position of the correct answer.
- **High-yield set:** `data/questions/high-yield.js` holds the curated `HIGH_YIELD_IDS` list (149 core IDs) and runs after all core and curated question files, marking each match with `q.highYield = true` and exposing `window.AEC_HIGH_YIELD`. To promote or demote a question, add or remove its ID there; it then joins or leaves the **High-yield** practice scope, the question-card chip and the search label. Curated-practice additions are not automatically high-yield.
- **Curated-practice additions:** `curated-hy41.js` (161), `curated-hp.js` (76) and `curated-rep.js` (9) each set `curated: true`, `curatedSet`, and the matching `subject`. They are provenance-labelled study aids, not official ECP content. If you add another question file, load it before `high-yield.js` in `index.html`.
- **Original 51 additions:** `additions-51.js` holds 51 ordinary practice rows added on 26 December 2026 (6 English, 6 Islamiat, 6 Current Affairs, 6 Pakistan Affairs, 6 General Knowledge, 8 IQ, 6 Constitution, 7 Elections Act). They carry no `curated`, `curatedSet` or `highYield` flag and load after `curated-rep.js` and before `high-yield.js`.
- **Notes / topics / interview questions:** append objects to the arrays in `data/notes.js`, `data/essays.js` and `data/interview.js`. The search index is rebuilt from these arrays at runtime, so new items become searchable automatically.
- **Deadlines, status and official facts:** edit `data/exam.js` (`meta`, `quickFacts`, `updatesWatch`, `sources`, etc.) and the matching copy in `js/views-core.js` if labels change. The sidebar footer and page footer carry the "Status checked" date and current status.
- After any data edit, reload the page; if you add a new JS file, add its `<script>` tag to `index.html` in the right order.

---

## 11. Quality checks and known limits

- Verified in Chrome with a route sweep across every page (including invalid IDs and unknown routes), full mock and subject mock exams, pause/resume/reload, auto-submit at time-up, practice sessions, mistake-bank clearing, essay autosave and clock persistence, snapshot load/delete, interview mock-board scoring, export → import round-trip, reset, search (mouse and keyboard), mobile-width layout and overflow, and storage-failure handling.
- **Question-bank audit (26 Dec 2026, post-import):** 1,000 unique IDs (703 core + 161 HY41 + 76 High-Probability + 9 repeat-pattern + 51 original additions); four distinct options per question; answer index within 0–3; non-empty explanations and references; no duplicate IDs; every `AEC_HIGH_YIELD` ID resolves to a real question (149 tagged); all 246 curated rows carry `curated`/`curatedSet` provenance; none of the 51 additions carries a curated or high-yield flag; excluded duplicates, the four date-sensitive HP rows and the generated banks are absent. Tests cover the bank's structure and sources, not the grading policy of any third party.
- **Practice timer:** 100 minutes for the full mock and 1 minute per question for subject mocks are training settings. The official syllabus fixes marks, not duration; the 2026 notice may specify otherwise.
- **Model essays** are shorter than 1,500 words by design and say so; use them for structure and evidence, then expand them to exam length in the simulator.
- **Current affairs** are frozen at 26 December 2026. Anything that happens after that date is not in the tracker or the question bank; check the "Current affairs after 26 December 2026" watch item in Exam Brief → Updates.
- **Elections (Amendment) Bill 2026:** if it becomes law, revisit the Elections Act 2017 notes and questions it affects (the app flags this in the relevant places).
- **Printing:** the essay draft has a Print draft button and print CSS hides navigation; layout of very long tables in print is best-effort.
- **OCR/formatting:** official PDFs are stored as published; the app's summaries are plain-language rewrites, so read the PDFs for exact statutory wording.

---

## 12. Disclaimer

AEC Prep, created by Mr. CHACHAR, is an independent, unofficial study tool. It is not affiliated with, endorsed by, or connected to the Election Commission of Pakistan or any testing agency. Official advertisements, notices, syllabi, corrigenda and the Commission's published documents are the final authority on eligibility, dates, the test pattern, marking and selection. Practice questions (including the clearly labelled curated-practice additions and the 51 original additions), notes, model essays, interview prompts and scoring bands are study material and are not official or actual exam content. Use of the app is at your own discretion; always verify deadlines and application status on `jobs.ecp.gov.pk`.
