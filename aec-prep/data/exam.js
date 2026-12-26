/* AEC Prep — official exam metadata, syllabus and cycle status.
   Facts verified against official ECP sources on 26 December 2026.
   Clearly separates official 2025-cycle rules from practice content. */
window.AEC_EXAM = {
  meta: {
    title: "Assistant Election Commissioner (BS-17)",
    shortTitle: "AEC (BS-17)",
    employer: "Election Commission of Pakistan",
    cycle: "2026 recruitment cycle",
    jobId: "B-2026-010",
    portalJobId: 221,
    advertisementDate: "12 December 2026",
    advertisementRef: "PID(I)5332/26 (newspaper publication; see official portal for the authoritative notice)",
    lastDate: "31 December 2026",
    lastDateIso: "2026-12-31T23:59:00+05:00",
    applicationMode: "Online only through the ECP Online Recruitment System (jobs.ecp.gov.pk)",
    statusShort: "2026 test notice awaited",
    statusLong: "Applications are open until 31 December 2026. ECP has not yet announced a test date, test pattern, syllabus or testing agency for this 2026 vacancy. The latest published AEC syllabus and selection rules are from the 2025 cycle and are used here as the official reference until ECP issues a 2026 notice.",
    checkedOn: "26 December 2026",
    portalUrl: "https://jobs.ecp.gov.pk/Home/JobDetails?JobID=221",
    ecpUrl: "https://ecp.gov.pk/",
    syllabusPageUrl: "https://ecp.gov.pk/syllabus-for-the-post-of-assistant-election-commissioner-aec"
  },

  quickFacts: [
    { label: "Post", value: "Assistant Election Commissioner", sub: "Regular post · Pay scale BS-17" },
    { label: "Total posts", value: "14", sub: "All advertised for Balochistan domicile" },
    { label: "Quota split", value: "12 · 1 · 1", sub: "Open Merit 12 · Female 1 · Non-Muslim (Minority) 1" },
    { label: "Age limit", value: "18–35 years", sub: "Upper-age relaxation under the 1993 Rules" },
    { label: "Place of posting", value: "Anywhere in Pakistan", sub: "Advertised location: anywhere in Pakistan" },
    { label: "Last date", value: "31 December 2026", sub: "Apply online; hand-delivered applications are not accepted" }
  ],

  eligibility: [
    {
      title: "16 years of education",
      detail: "MA / MSc (2nd Division); BA (Hons) / BSc (Hons), BCom (Hons) or BS (Hons) (minimum 16 years of education); or LLB (5 years) (2nd Division).",
      source: "ECP job page, Job ID B-2026-010"
    },
    {
      title: "LLB (3 years) + experience",
      detail: "LLB (3 years) in 2nd Division with two years of service experience in any Government Organisation.",
      source: "ECP job page, Job ID B-2026-010"
    },
    {
      title: "BA / BSc (14 years) + experience",
      detail: "BA or BSc in 2nd Division with two years of continuous service experience in any Government Organisation.",
      source: "ECP job page, Job ID B-2026-010"
    }
  ],

  applicationNotes: [
    "Apply online through jobs.ecp.gov.pk within 20 days of the newspaper advertisement; the portal shows the closing date as 31 December 2026.",
    "Upper-age relaxation is admissible under the Initial Appointment to Civil Posts (Relaxation of Upper Age Limit) Rules, 1993.",
    "Candidates already in Government, semi-Government or autonomous bodies should apply through proper channel.",
    "No TA/DA is admissible for the test or interview. Only shortlisted candidates will be called.",
    "The degree must have been obtained — or applied for — on or before the closing date, and proof must be produced at the interview if shortlisted.",
    "The appointing authority may increase or decrease the number of vacancies or cancel the recruitment process, in whole or in part.",
    "Applications received by hand will not be entertained. Incomplete or ineligible applications will be rejected."
  ],

  /* The latest officially published AEC syllabus (2025 cycle). No 2026 syllabus has been issued. */
  syllabus: {
    label: "Official AEC syllabus — latest published version (2025 cycle)",
    caveat: "ECP has not published a 2026-specific syllabus or test pattern for this vacancy as of 26 December 2026. This is the most recent official AEC syllabus; use it as the working blueprint, and switch to the 2026 notice the moment ECP publishes one.",
    passing: "Passing marks: 60% (MCQ-based test)",
    total: 100,
    paperDurationNote: "The official AEC syllabus does not state a test duration. Mock timers in this app are practice settings only.",
    subjects: [
      { key: "english", name: "English", marks: 10, icon: "book", blurb: "Grammar, vocabulary, sentence structure, punctuation and usage." },
      { key: "islamiat", name: "Islamiat", marks: 10, icon: "star", blurb: "Quran, Hadith, Seerat, Islamic jurisprudence, history and pillars." },
      { key: "current-affairs", name: "Current Affairs", marks: 10, icon: "globe", blurb: "National and international events, institutions and issues." },
      { key: "pakistan-affairs", name: "Pakistan Affairs", marks: 10, icon: "flag", blurb: "Freedom movement, history, government, geography, economy, defence and culture." },
      { key: "general-knowledge", name: "General Knowledge", marks: 10, icon: "compass", blurb: "World geography, science, sport, art, literature, organisations and awards." },
      { key: "iq", name: "Intelligence / IQ", marks: 15, icon: "puzzle", blurb: "Verbal and non-verbal reasoning, series, arithmetic and logic." },
      { key: "constitution", name: "Constitution of Pakistan", marks: 15, icon: "scale", blurb: "Constitutional text, fundamental rights, institutions and amendments." },
      { key: "elections-act", name: "The Elections Act, 2017", marks: 20, icon: "ballot", blurb: "ECP powers, electoral process, offences, political parties and caretaker rules." }
    ]
  },

  /* Practice blueprint: how this app distributes questions. Not an official topic list. */
  practiceBlueprint: {
    note: "The official syllabus names only the eight subjects and their marks. Topic breakdowns and mock timing in this app are practice design choices, not ECP disclosures.",
    mockTotal: 100,
    mockQuestions: { english: 10, islamiat: 10, "current-affairs": 10, "pakistan-affairs": 10, "general-knowledge": 10, iq: 15, constitution: 15, "elections-act": 20 },
    mockMinutes: 100,
    passPercent: 60
  },

  essayExam: {
    title: "English Essay Writing Examination (second phase)",
    rules: [
      "Ten (10) topics are provided in the paper.",
      "Write an English essay of 1,500 words on any one of the given topics.",
      "Time allowed: 2 hours.",
      "Quantifying requirement: 50% marks to qualify.",
      "Candidates are expected to show comprehensive, logically sequenced, research-based knowledge.",
      "Articulation, expression and English style are examined."
    ],
    source: "Official AEC syllabus; Policy Instructions for 2nd Phase (English Essay Examination)"
  },

  selectionProcess: {
    officialStatus: "The 2026 advertisement only states that shortlisted candidates will be called for test/interview. The detailed stages below are from the 2025 AEC cycle's official policy instructions and public notice — the latest published AEC procedure.",
    stages: [
      {
        step: 1,
        title: "Online application & shortlisting",
        detail: "Apply through the ECP Online Recruitment System. Only shortlisted candidates are called. In the 2025 cycle, the screening test came first.",
        basis: "2026 job page"
      },
      {
        step: 2,
        title: "MCQ screening test",
        detail: "100 marks across eight subjects. Qualifying marks: 60%.",
        basis: "2025 syllabus & public notice dated 11-12-2025"
      },
      {
        step: 3,
        title: "Shortlist for the essay paper",
        detail: "15 candidates against each seat (open merit or provincial quota) are shortlisted strictly on merit from among those who secured 60% or above in the MCQs test.",
        basis: "Public notice dated 11-12-2025"
      },
      {
        step: 4,
        title: "English essay examination",
        detail: "1,500 words in 2 hours on one of 10 topics. Minimum qualifying marks: 50%.",
        basis: "Essay policy instructions & syllabus"
      },
      {
        step: 5,
        title: "Shortlist for interview",
        detail: "5 candidates against each quota seat. The shortlist is made on cumulative marks of MCQs + English essay, subject to scoring at least 50% in the essay.",
        basis: "Public notice dated 11-12-2025; Establishment Division OM No. F.53/1/2008-SP dated 03-03-2015"
      },
      {
        step: 6,
        title: "Interview & final merit",
        detail: "Interview of shortlisted candidates and final merit as per ECP policy. The 2026 advertisement mentions test/interview only; wait for the official 2026 notice for the exact final-stage weights.",
        basis: "2026 job page; 2025 cycle practice"
      }
    ]
  },

  publicNotice2025: {
    title: "ECP Public Notice dated 11 December 2025",
    points: [
      "Clarified that the qualifying marks for the MCQ screening test were 60%; only candidates scoring 60% or above were considered qualified.",
      "Essay-paper shortlisting: 15 candidates per seat (open merit or provincial quota) strictly on merit from among MCQ qualifiers. ECP illustrated: 5 seats and 200 qualifiers = 75 called to the essay paper.",
      "Essay qualifying marks: 50%. Interview shortlisting used cumulative MCQ + essay marks, subject to scoring 50% or above in the essay.",
      "Interview shortlisting: 5 candidates against each quota seat.",
      "Questions 59 and 99 of the 6 December 2025 screening test were found to have no correct option. Grace marks for both questions were awarded uniformly to all candidates who appeared and reflected in final scoring."
    ]
  },

  timeline: [
    { date: "9 Jul 2025", title: "2025 AEC advertisement", detail: "Previous cycle advertised (27 posts; later increased to 39 by corrigendum).", official: true, cycle: "2025" },
    { date: "6 Dec 2025", title: "2025 MCQ screening test", detail: "Screening test held for the 2025 AEC cycle (reported date, 6 Dec 2025).", official: true, cycle: "2025" },
    { date: "11 Dec 2025", title: "Public notice on passing criteria", detail: "ECP clarified 60% pass mark, 15-per-seat essay shortlist, 5-per-seat interview shortlist and grace marks for Q59 & Q99.", official: true, cycle: "2025" },
    { date: "26 Feb 2026", title: "Corrigendum & merit lists", detail: "Posts revised to 39; 2025-cycle merit lists published in February 2026.", official: true, cycle: "2025" },
    { date: "12 Dec 2026", title: "2026 AEC advertisement (Job ID B-2026-010)", detail: "14 posts for Balochistan domicile: Open Merit 12, Female 1, Non-Muslim 1. New cycle.", official: true, cycle: "2026" },
    { date: "26 Dec 2026", title: "Status checked", detail: "No 2026 test date, pattern, syllabus or testing agency announced on the ECP job portal.", official: true, cycle: "2026" },
    { date: "31 Dec 2026", title: "Online applications close", detail: "Last date shown on the ECP job portal.", official: true, cycle: "2026" },
    { date: "Awaited", title: "2026 shortlisting, test, essay & interview", detail: "Watch jobs.ecp.gov.pk and the ECP website for the official notice.", official: true, cycle: "2026" }
  ],

  officialVsPractice: [
    { item: "2005 vs 2025 syllabus", official: "Official AEC syllabus (latest published, 2025 cycle): 8 subjects, 100 marks, 60% pass.", practice: "This app follows that subject/mark blueprint for full mocks and labels all topic breakdowns as practice design." },
    { item: "Test date & duration", official: "Not announced for 2026. Syllabus does not state a duration.", practice: "Full mock uses a 100-minute practice timer; treat it as a training setting, not an official rule." },
    { item: "Number of questions", official: "Syllabus fixes marks (100), not explicitly a question count.", practice: "Full mock uses 100 MCQs = 1 mark each, matching the 100-mark paper." },
    { item: "Question content", official: "Syllabus names subjects only; ECP does not publish a topic list or model paper.", practice: "Topic tags, notes, explanations and references are original study material." },
    { item: "2025 recalled questions", official: "ECP has not released the 2025 paper or answer key (except the Q59/Q99 grace-marks notice).", practice: "A few questions marked '2025 recall style' are based on publicly shared recollections and independently re-verified; they are not official past papers." },
    { item: "Elections Act 2026 bill", official: "The Elections (Amendment) Bill, 2026 — to replace Supreme Court references with the Federal Constitutional Court in the Elections Act — was still before a Senate committee in December 2026.", practice: "Questions state the Act as modified up to 5 August 2023; where a pending bill matters, the explanation says so." },
    { item: "Current affairs", official: "No cut-off date specified.", practice: "Current-affairs content is dated 26 December 2026. Keep a monthly tracker for news after that date." }
  ],

  updatesWatch: [
    {
      title: "2026 AEC test notice",
      status: "Awaited",
      detail: "Check jobs.ecp.gov.pk → Latest Updates and the job page for shortlisting, test date, pattern, syllabus, testing agency and call letters. Until then, the 2025 official syllabus is the best available blueprint.",
      action: "Re-check every 2–3 days until the test notice appears."
    },
    {
      title: "Elections (Amendment) Bill, 2026",
      status: "Pending in Senate committee (as of early Dec 2026)",
      detail: "Passed by the National Assembly in January 2026; the Senate Standing Committee on Law and Justice was still examining it in November–December 2026. The bill would substitute the Supreme Court with the Federal Constitutional Court in provisions such as sections 9, 66, 104, 104A, 155, 202 and 212 of the Elections Act, 2017. It is not treated as law in this app.",
      action: "If it becomes law, update answers on ss. 9(5), 155, 202 and 212 appeal forums."
    },
    {
      title: "27th Amendment (2025) — already in force",
      status: "In force (assent 13 Nov 2025)",
      detail: "Created the Federal Constitutional Court; shifted constitutional disputes, fundamental-rights enforcement of public importance and advisory jurisdiction to it; Article 63A defection appeals now go to the FCC; Article 189 makes FCC rulings binding on all courts including the Supreme Court; Article 243(4) makes the COAS concurrently Chief of Defence Forces. This app's Constitution questions follow the 2026 consolidated text.",
      action: "Learn old-vs-new distinctions — examiners often test the changed forum."
    },
    {
      title: "Current affairs after 26 December 2026",
      status: "Rolling",
      detail: "The current-affairs question bank is frozen at 26 December 2026. If the test is held later, recent months will matter.",
      action: "Use the monthly tracker in Learn → Current Affairs and add one page of verified national and international events each month."
    }
  ],

  examDayFacts: [
    "The 2025 public notice shows ECP reviews questions after the test; challenges can lead to grace marks for all.",
    "MCQs are likely to be speed-sensitive (100 marks across 8 subjects). Practise skipping and returning.",
    "The Elections Act and Constitution together carry 35 marks — more than any other two subjects.",
    "The essay phase counts cumulative MCQ + essay for interview shortlisting, so a strong essay can improve your position even if your MCQ score is near the cut-off."
  ],

  areYouEligible: [
    { q: "Do I need to be a Balochistan domicile holder?", a: "Yes. All 14 posts in this advertisement are against Balochistan domicile (Open Merit 12, Female 1, Non-Muslim/Minority 1). Check the quota you are applying against." },
    { q: "Is a fresh BA/BSc (14 years) enough?", a: "Not by itself. A 14-year BA/BSc needs 2nd Division plus two years of continuous service experience in any Government Organisation. A 16-year degree (MA/MSc, BA/BSc Hons, BCom Hons, BS Hons, LLB 5-year) does not require that experience." },
    { q: "What is the age limit?", a: "18 to 35 years, with relaxation of the upper age limit admissible under the Initial Appointment to Civil Posts (Relaxation of Upper Age Limit) Rules, 1993." },
    { q: "Can I apply by hand or email?", a: "No. Apply online through the ECP Online Recruitment System; applications received by hand are not entertained." },
    { q: "Is TA/DA paid for the test or interview?", a: "No. The advertisement says only shortlisted candidates will be called and no TA/DA is admissible." },
    { q: "Has a 2026 test date been announced?", a: "Not as of 26 December 2026. Any date, pattern or syllabus you see elsewhere is unofficial unless it appears on jobs.ecp.gov.pk or ecp.gov.pk." }
  ],

  sources: [
    {
      title: "ECP Online Recruitment System — Assistant Election Commissioner (BS-17), Job ID B-2026-010",
      url: "https://jobs.ecp.gov.pk/Home/JobDetails?JobID=221",
      note: "Official live job page: quota, qualifications, age, instructions and closing date (read 26 Dec 2026).",
      local: null
    },
    {
      title: "Syllabus for the Post of Assistant Election Commissioner (BS-17) — 2025",
      url: "https://jobs.ecp.gov.pk/uploads/AEC_Syllabus_2025.pdf",
      archiveUrl: "https://web.archive.org/web/20250810041947id_/https://jobs.ecp.gov.pk/uploads/AEC_Syllabus_2025.pdf",
      note: "Official 1-page scanned syllabus: 8 subjects, 100 marks, 60% pass; essay 1500 words / 2 hours / 10 topics.",
      local: "reference/AEC_Syllabus_2025.pdf"
    },
    {
      title: "Public Notice — Clarification Regarding Passing Criteria and Review of Questions (11-12-2025)",
      url: "https://jobs.ecp.gov.pk/uploads/AEC_Public_Notice_11122025.pdf",
      archiveUrl: "https://web.archive.org/web/20260306001821id_/https://jobs.ecp.gov.pk/uploads/AEC_Public_Notice_11122025.pdf",
      note: "Official notice: 60% pass, 15-per-seat essay shortlist, 5-per-seat interview shortlist, 50% essay threshold, grace marks Q59 & Q99.",
      local: "reference/AEC_Public_Notice_2025-12-11.pdf"
    },
    {
      title: "Policy Instructions for Shortlisted Candidates — 2nd Phase (English Essay Examination)",
      url: "https://jobs.ecp.gov.pk/uploads/POLICY_INSTRUCTIONS_AEC.pdf",
      archiveUrl: "https://web.archive.org/web/20260115084042id_/https://jobs.ecp.gov.pk/uploads/POLICY_INSTRUCTIONS_AEC.pdf",
      note: "Official essay-phase policy: 10 topics, 1500 words, 2 hours, 50% qualifying, cumulative merit for interview shortlist.",
      local: "reference/AEC_Essay_Policy_Instructions.pdf"
    },
    {
      title: "Constitution of the Islamic Republic of Pakistan (consolidated official text, 2026)",
      url: "https://ecp.gov.pk/",
      note: "Official consolidated text incorporating the 26th and 27th Amendments; used for all Constitution answers.",
      local: "reference/Constitution_of_Pakistan_consolidated_2026.pdf"
    },
    {
      title: "Elections Act, 2017 (as modified up to 5 August 2023) — ECP",
      url: "https://ecp.gov.pk/election-laws",
      note: "Official consolidated text including the Elections (Second Amendment) Act, 2023; used for all Elections Act answers unless noted.",
      local: "reference/Elections_Act_2017_as_modified_2023-08-05.pdf"
    },
    {
      title: "ECP — Syllabus for the post of Assistant Election Commissioner (AEC)",
      url: "https://ecp.gov.pk/syllabus-for-the-post-of-assistant-election-commissioner-aec",
      note: "ECP website page listing the AEC syllabus (content loads dynamically; the PDF above is the underlying document).",
      local: null
    }
  ]
};
