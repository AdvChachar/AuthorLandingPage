/* AEC Prep — English Essay Lab data.
   Official essay-phase rules come from the AEC syllabus and ECP policy instructions
   (1500 words, 2 hours, 10 topics, 50% qualifying). Rubric, time plan, outlines and
   model essays are original practice material, not ECP disclosures. */
window.AEC_ESSAYS = {
  updated: "26 December 2026",
  officialRules: [
    "Ten (10) topics are given in the essay paper; you write on any ONE.",
    "Word requirement: about 1,500 words. Time allowed: 2 hours.",
    "Qualifying marks: 50%. The essay phase is the second stage after the MCQ screening test.",
    "Candidates are expected to show comprehensive, logically sequenced and research-based knowledge.",
    "Articulation, expression and English style are examined alongside content.",
    "For interview shortlisting, marks of the MCQ test and the essay are added together, subject to securing at least 50% in the essay (2025 policy)."
  ],
  practiceNote: "ECP does not publish a marking scheme, model essays or a list of past topics. Everything below — the rubric, time plan, phrase bank, 12 practice topics and 2 model essays — is original practice material built around the official skills named in the policy instructions. Use the simulator in Exam mode; it autosaves your draft in this browser.",

  rubric: [
    { key: "content", name: "Content & knowledge", weight: 35,
      lookFor: ["Direct relevance to the exact wording of the topic", "Accurate facts, concepts and examples", "Depth: causes, consequences, tensions — not a list"],
      maximise: ["Rewrite the topic in your own words and define its key term in the introduction", "Give at least one concrete, verifiable example for every argument", "Say something beyond the obvious: name a trade-off or a counter-trend"] },
    { key: "structure", name: "Argument & organisation", weight: 25,
      lookFor: ["Clear thesis (the line you will defend)", "Each paragraph with one controlling idea", "Logical progression and a genuine conclusion"],
      maximise: ["Plan for 8–10 minutes before writing", "Open each paragraph with a signpost sentence", "Include one counterargument paragraph and answer it"] },
    { key: "expression", name: "Expression & style", weight: 15,
      lookFor: ["Formal, plain academic register", "Varied sentence length; precise word choice", "Cohesion between sentences and paragraphs"],
      maximise: ["Prefer short, clear sentences to long tangled ones", "Use active voice and concrete verbs", "Cut clichés and filler phrases"] },
    { key: "language", name: "Grammar, punctuation & spelling", weight: 15,
      lookFor: ["Subject–verb agreement, tense consistency", "Correct use of articles and prepositions", "Accurate punctuation, including commas and apostrophes"],
      maximise: ["Reserve the last 10 minutes for proofreading", "Check verb forms and plurals first; those errors cost the most", "Leave space between lines for corrections"] },
    { key: "presentation", name: "Presentation & length discipline", weight: 10,
      lookFor: ["Legible handwriting; clear paragraph breaks", "Word count close to 1,500", "A complete essay within the time limit"],
      maximise: ["Practise writing by hand at least twice before the test", "Do not spend more than 2 minutes on the title or number", "Aim for 1,450–1,600 words; a complete shorter essay beats an unfinished longer one"] }
  ],

  timePlan: [
    { phase: "1. Choose & decode", minutes: "0–8", target: "Pick the topic", tips: ["Read all ten topics once", "Choose the one where you have three solid arguments AND at least two examples", "Underline the command word (discuss, analyse, evaluate, to what extent) and rewrite the prompt in one sentence"] },
    { phase: "2. Plan", minutes: "8–18", target: "Thesis + skeleton", tips: ["Write your thesis in one sentence", "Jot 3 supporting arguments and 1 counterargument", "List the example or fact you will use for each — if you cannot name one, change the argument"] },
    { phase: "3. Write", minutes: "18–95", target: "~1,150–1,250 words", tips: ["Write the body paragraphs first if the introduction is slow to form", "Keep to one idea per paragraph", "Leave a blank line between paragraphs; no need for elaborate headings"] },
    { phase: "4. Finish", minutes: "95–110", target: "Introduction + conclusion", tips: ["Write the introduction last if necessary, but never leave it out", "The conclusion should answer the question, not merely summarise", "Add a final sentence that names the price of inaction or the condition for success"] },
    { phase: "5. Revise", minutes: "110–120", target: "Proofread", tips: ["Check facts and dates", "Fix tense shifts and subject–verb agreement", "Count words; add a crisp example or cut a redundant paragraph"] }
  ],

  structure: [
    { part: "Introduction (~150–180 words)", job: "Hook → context → define terms → thesis → roadmap in one sentence.", tips: ["Do not start with 'Since the dawn of civilisation' or a dictionary definition", "State your position clearly; an essay without a thesis loses the organisation marks"] },
    { part: "Body paragraph A — strongest argument (~300–330 words)", job: "Topic sentence → explain → evidence/example → link back to the thesis.", tips: ["Use the 'PEEL' pattern: Point, Explain, Evidence, Link", "One paragraph = one idea; do not cram two arguments into one"] },
    { part: "Body paragraph B — second argument (~300–330 words)", job: "A different perspective: economic, institutional, social or international.", tips: ["Use a clear transition ('A second dimension is institutional…')", "Make the example specific: name the law, institution, event or policy"] },
    { part: "Body paragraph C — third argument or deeper analysis (~280–320 words)", job: "Address the hardest part of the question, or a consequence/case study.", tips: ["This is where a well-prepared candidate stands out", "If the question says 'to what extent', test limits here"] },
    { part: "Counterargument & rebuttal (~150–180 words)", job: "State the strongest objection fairly, then answer it.", tips: ["Use 'Critics argue… However,…'", "Conceding a limited point strengthens credibility; do not demolish your own thesis"] },
    { part: "Conclusion (~130–150 words)", job: "Restate the answer to the question and end with a forward-looking judgement.", tips: ["Do not introduce a new argument", "Avoid 'Thus, as discussed above…' — make a substantive final point"] }
  ],

  phraseBank: [
    { label: "Stating the thesis", items: ["This essay argues that …", "The evidence suggests that … is best understood not as … but as …", "While … has received most attention, the decisive factor is …"] },
    { label: "Adding & sequencing", items: ["A more fundamental point is …", "Equally important is the institutional dimension: …", "Beyond this lies a deeper question: …", "At the same time, …"] },
    { label: "Giving evidence", items: ["The experience of … illustrates this.", "This is borne out by …", "Article … of the Constitution, for instance, provides …", "The contrast with … is instructive."] },
    { label: "Conceding & rebutting", items: ["It is true that …; yet this does not establish that …", "A fair objection is that … The objection has force, but …", "The more persuasive reading is that …"] },
    { label: "Concluding", items: ["The task, therefore, is not merely to … but to …", "Nothing less than a sustained commitment to … will suffice.", "The cost of drift is higher than the cost of reform."] }
  ],

  traps: [
    "Memorised essay pasted onto a slightly different topic — examiners mark relevance first.",
    "A list of bullet-like facts with no argument between them.",
    "A very long introduction that never reaches a thesis.",
    "Emotional rhetoric and overused phrases ('burning issue', 'need of the hour', 'from times immemorial', 'leaves much to be desired').",
    "Fabricated statistics — a precise figure you cannot verify is a risk, not a reward; use qualitative statements or well-known facts instead.",
    "Contractions (don't, can't) and first-person anecdotes in a formal academic essay.",
    "Rhetorical-question chains without answers.",
    "One-sided treatment: ignoring the strongest objection makes the essay look naive.",
    "Running out of time before writing the conclusion."
  ],

  checklist: [
    "Does my introduction state a clear thesis that answers the exact question?",
    "Does each paragraph have one controlling idea and a signpost sentence?",
    "Is every major claim supported by an explanation, an example or a fact?",
    "Have I defined the key terms and kept to their meaning throughout?",
    "Is there a counterargument paragraph with a rebuttal?",
    "Does the conclusion answer the question rather than summarise mechanically?",
    "Are the facts, dates and legal references accurate?",
    "Is the register formal and the language plain, without clichés?",
    "Are verb forms, plurals, articles and prepositions correct?",
    "Is the word count between 1,450 and 1,600?",
    "Is the handwriting legible with clear paragraph breaks?",
    "Would a tired examiner be able to state my argument in one sentence after one reading?"
  ],

  topics: [
    {
      id: "t01", title: "Electoral integrity is the quiet foundation of democratic legitimacy.",
      category: "Polity & Elections", prompt: "‘Electoral integrity is the quiet foundation of democratic legitimacy.’ Discuss.",
      fit: "The natural essay for an ECP aspirant: shows you understand the institution you are applying to. Keep it analytical, not a description of ECP.",
      hook: "Democratic legitimacy is usually measured at the polling station; it is actually manufactured long before it.",
      thesis: "Elections command obedience only when the machinery that prepares, conducts and adjudicates them is independent and trustworthy; Pakistan's legal framework has the tools, and must now make them work.",
      outline: [
        { h: "Introduction", pts: ["Elections are the ritual; integrity is the substance.", "Define electoral integrity: accurate rolls, level playing field, honest counting, fair adjudication.", "Thesis: legitimacy depends on the quiet, repetitive work of neutral administration."] },
        { h: "Why integrity is the quiet foundation", pts: ["A vote is only a claim to authority if the loser can believe the count.", "Integrity converts power into accountability and opposition into a loyal alternative.", "It is 'quiet' because it shows in procedures, not speeches: rolls, symbols, bank accounts, result forms."] },
        { h: "Pakistan's legal architecture", pts: ["Constitution Arts 218–220: independent ECP; executive duty to assist.", "Elections Act 2017: s.4 directions enforceable as High Court orders; s.9 power to void a poll; s.10 contempt power; s.13 snapshot of results.", "s.55 disciplinary control over officials; s.95 recount thresholds; s.98 result within 14 days; s.137 annual asset returns."] },
        { h: "Where the strain shows", pts: ["Polarisation and mutual accusations of rigging corrode trust before results are announced.", "Weak enforcement of spending limits and asset returns; delays in adjudication.", "Participation gaps: s.9's presumption where women's turnout falls below 10%; low turnout among youth.", "Local government elections and the caretaker framework (s.230) still prompt questions of fairness."] },
        { h: "What makes integrity visible", pts: ["Merit-based appointment of the CEC and members (Art 213's 12-member committee).", "Technology with paper audit: results management system, EVM/biometric pilots only with trust.", "Timely election petitions (s.155: 180 days) and credible tribunals.", "Civil society, observers and a responsible media as auditors, not partisans."] },
        { h: "Conclusion", pts: ["Legitimacy is earned in details.", "An ECP that is slow to count or silent on violations invites the very instability the ballot is meant to prevent.", "The real question is not whether Pakistan has good election laws, but whether it has the habit of obeying them."] }
      ],
      evidence: ["Constitution Arts 213, 218, 219, 220, 224, 225, 226.", "Elections Act 2017 ss.4, 9, 10, 13, 47, 55, 95, 98, 132–137, 139–155.", "2025 public notice: 60% pass mark; 15 candidates per seat called for the essay; 5 per seat for interview.", "27th Amendment (2025): defection appeals (Art 63A) now go to the Federal Constitutional Court."],
      pitfalls: ["Do not turn the essay into a list of Elections Act sections; each section must serve an argument.", "Avoid partisan examples of disputed elections — discuss principles and verified rules.", "Do not claim the ECP is above criticism; examine how it can be made more trustworthy."],
      keywords: ["legitimacy", "impartiality", "adjudication", "transparency", "accountability"]
    },
    {
      id: "t02", title: "Federalism after the 18th Amendment: has devolution delivered?",
      category: "Polity & Constitution", prompt: "Fifteen years after the 18th Amendment, has devolution strengthened Pakistan's federation?",
      fit: "Tests constitutional knowledge plus service-delivery reasoning. Be balanced: devolution succeeded as a constitutional principle and struggled in capacity and finance.",
      hook: "The 18th Amendment answered an old question — who should govern — and opened a harder one: what happens when the answer is implemented?",
      thesis: "The 18th Amendment made the federation more legitimate by restoring provincial autonomy, but its promise of better services remains uneven because fiscal dependence, weak provincial capacity and unfinished coordination persist.",
      outline: [
        { h: "Introduction", pts: ["The 18th Amendment (2010) was the most extensive constitutional reform since 1973.", "It devolved 47 subjects, renamed NWFP as Khyber Pakhtunkhwa, expanded fundamental rights (Arts 10A, 19A, 25A) and repealed Art 58(2)(b).", "Thesis: landmark in principle, incomplete in practice."] },
        { h: "What the amendment changed", pts: ["Provincial autonomy: social sectors, health, education, local government, culture.", "Expanded rights and an independent election commission appointment process (Art 213).", "Balochistan and smaller provinces gained recognition and resources (NFC award)."] },
        { h: "What devolution delivered", pts: ["Political voice: provinces own policy priorities, e.g., health and education.", "Policy innovation: provinces experiment with health insurance, schools' reform and irrigation.", "Constitutional stability: demands for further autonomy were answered within the system."] },
        { h: "What has lagged", pts: ["Fiscal dependence: provinces raise a small share of their revenue; federal transfers dominate.", "Capacity: uneven planning, procurement and monitoring; teacher and health-worker absenteeism.", "Coordination gaps: inter-provincial councils and federal–provincial dispute resolution (now the FCC's original jurisdiction under Art 175E).", "Local governments: a third tier often neglected after devolution."] },
        { h: "The way forward", pts: ["Strengthen provincial revenue effort (property, agriculture, services).", "Build capacity in data, budgeting and accountability.", "Functional coordination bodies and fair dispute resolution.", "Complete the local government tier."] },
        { h: "Conclusion", pts: ["Devolution is not a one-off amendment but a practice of shared responsibility.", "The federation is stronger when the smallest tier of government is competent and the provinces treat autonomy as stewardship."] }
      ],
      evidence: ["Constitution (Eighteenth Amendment) Act, 2010.", "Constitution Arts 59, 106, 160 (NFC), 175E (inter-governmental disputes before FCC after 27th Amendment).", "Council of Common Interests (Art 153) and National Economic Council (Art 156)."],
      pitfalls: ["Do not argue for reversing devolution — even critics focus on capacity and finance.", "Avoid unverified hospital or school statistics; use qualitative evidence."],
      keywords: ["autonomy", "fiscal federalism", "capacity", "coordinating federalism"]
    },
    {
      id: "t03", title: "Pakistan's youth bulge: dividend or time bomb?",
      category: "Society & Economy", prompt: "With a large share of its population below 30, is Pakistan's youth bulge a dividend or a time bomb?",
      fit: "Allows economic data, education, employment and governance discussion. A 'both' answer works if you state clearly which way you think the balance tips.",
      hook: "A generation is not a natural resource; it becomes one only when it has skills, jobs and a voice.",
      thesis: "Pakistan's youth bulge is neither automatic dividend nor inevitable disaster: it is a window that closes unless education, skills, jobs and participation are delivered soon.",
      outline: [
        { h: "Introduction", pts: ["2023 census: 241.5 million people, growth rate 2.55%.", "A youth-heavy population is a classic 'demographic dividend' moment.", "Thesis: the dividend is conditional; the time to act is now."] },
        { h: "Why it could be a dividend", pts: ["Labour supply, consumption and entrepreneurship.", "Digital work and freelancing; diaspora, remittances and knowledge networks.", "A young electorate can reward reform and long-term thinking."] },
        { h: "Why it could become a time bomb", pts: ["Education quality and out-of-school children.", "Jobless growth: agriculture's low productivity, limited manufacturing, slow industrial transition.", "Migration pressure, brain drain and urban informality.", "Social media: mobilisation for good causes, but also polarisation and despair."] },
        { h: "What the state must do", pts: ["Foundational literacy and numeracy; technical and vocational training aligned with industry.", "SME credit, start-up ecosystems and export-led manufacturing; energy at competitive cost.", "Youth participation in local governance and public service.", "Population and health policy: lower fertility now pays later."] },
        { h: "Conclusion", pts: ["The bulge is a window, not a guarantee.", "If the state spends its best years failing the young, demography will present the bill.", "A nation that listens to its youth is the only one that can grow old gracefully."] }
      ],
      evidence: ["7th Population and Housing Census 2023: 241.5 million; annual growth 2.55%.", "Constitution Art 25A (free compulsory education 5–16).", "SIFC and CPEC phase-II as platforms for skills, IT and industrial cooperation."],
      pitfalls: ["Do not invent youth unemployment percentages; speak of 'jobless growth' and 'underemployment' qualitatively.", "Avoid blaming the youth or the state alone — structure the argument around opportunities and policies."],
      keywords: ["demographic dividend", "human capital", "skills", "participation"]
    },
    {
      id: "t04", title: "Water security is Pakistan's defining climate challenge.",
      category: "Climate & Environment", prompt: "‘Water security, not geopolitics, is Pakistan's defining challenge of the coming decade.’ To what extent do you agree?",
      fit: "Strong technical essay with a clear 'to what extent' judgement. Pair climate facts with governance and regional cooperation.",
      hook: "A country can survive a hostile neighbour; it cannot negotiate with a glacier that melts too fast or a monsoon that arrives all at once.",
      thesis: "Water security is indeed among the deepest threats to Pakistan's stability, though it is inseparable from geopolitics, since the Indus system crosses borders and the country's ability to adapt depends on both internal governance and external cooperation.",
      outline: [
        { h: "Introduction", pts: ["Pakistan is among the most climate-vulnerable countries despite a tiny share of global emissions.", "Water is the common thread: floods, droughts, glacial melt and irrigation.", "Thesis: agree 'to a large extent' while showing the link to geopolitics."] },
        { h: "The hydrological stress", pts: ["Indus basin: snow and glacier melt in the Karakoram/Himalayas, monsoon rainfall.", "Floods (2010, 2022) and drought cycles; heatwaves and changing monsoon.", "Glacial lake outburst risk; sedimentation reducing reservoir capacity.", "Per-capita water availability has fallen below the scarcity threshold."] },
        { h: "Governance failures", pts: ["Storage capacity and irrigation inefficiency (flood irrigation).", "Water pricing, cropping patterns and groundwater depletion.", "Provincial coordination and the Indus River System Authority.", "Urban water supply losses and contamination."] },
        { h: "Geopolitics: cooperation or coercion", pts: ["Indus Waters Treaty 1960; India's 2025 decision to hold the Treaty in abeyance; Pakistan's legal and diplomatic response.", "The treaty survived wars but needs updating for climate stress; water must remain insulated from politics.", "Afghanistan: Kabul River basin and transboundary cooperation."] },
        { h: "What should be done", pts: ["Storage and recharge: small and medium dams, rainwater harvesting, wetlands.", "Efficiency: drip irrigation, crop choice, water pricing and metering.", "Early warning and flood-proof infrastructure; climate finance and loss and damage access.", "Data, research and regional dialogue."] },
        { h: "Conclusion", pts: ["Water is the test of whether Pakistan can govern like a federation.", "The challenge is not shortage alone but mismanagement.", "Hydrology, not ideology, will set the limits of the next decade."] }
      ],
      evidence: ["UNFCCC COP30 (Belém, 2025) and COP31 (Antalya, 2026: no overarching cover decision; technical decisions only).", "COP29 NCQG: $300 billion a year by 2035.", "Indus Waters Treaty (1960, World Bank as mediator); India's 2025 in-abeyance decision.", "Article 25A, Art 14 (privacy/dignity), Art 9."],
      pitfalls: ["Do not state exact water availability figures you are not sure of; say 'below the internationally recognised scarcity threshold'.", "Do not make the essay purely anti-India; 'to what extent' invites balance."],
      keywords: ["adaptation", "Indus basin", "resilience", "transboundary", "governance"]
    },
    {
      id: "t05", title: "Broadening the tax base is the defining economic challenge of the next decade.",
      category: "Economy & Public Finance", prompt: "‘Broadening the tax base is the defining economic challenge of the next decade.’ Discuss.",
      fit: "Lets you connect fiscal capacity with the social contract, federalism and public services.",
      hook: "A state that cannot collect taxes cannot build schools; a citizen who pays none rarely asks where the money went.",
      thesis: "Pakistan cannot stabilise its economy or fund human development on a narrow, inequitable tax base; reform requires not only better administration but a new fiscal bargain between state and citizen.",
      outline: [
        { h: "Introduction", pts: ["Low tax-to-GDP ratio and narrow base: a few sectors and wage earners bear the burden.", "Tax capacity is state capacity.", "Thesis: broadening the base is both an economic and a political reform."] },
        { h: "Why the base is narrow", pts: ["Large informal economy and agriculture's under-taxation.", "Exemptions, preferential treatment and weak enforcement of property and retail taxes.", "Tax evasion and undocumented cash economy; low trust in how money is spent."] },
        { h: "Consequences of a narrow base", pts: ["Debt dependence and high interest payments crowding out health and education.", "Volatile revenues, stop-start investment and repeated IMF programmes.", "Inequity: the salaried and compliant pay more than the powerful."] },
        { h: "Reform agenda", pts: ["Simplify and broaden GST; reduce exemptions; tax services and digital economy.", "Document the economy: CNIC-linked databases, integration of FBR and provincial systems.", "Property tax and agricultural income tax; fair and transparent valuation.", "Spending accountability: publish budgets and outcomes; a visible social contract.", "Provincial cooperation (NFC and 18th Amendment)."] },
        { h: "Counterargument", pts: ["Critics say raising taxes chokes growth. Rebuttal: the issue is the composition — taxes on consumption and evasion distort less than taxes on production, and spending on education and infrastructure raises growth."] },
        { h: "Conclusion", pts: ["Tax reform is a mirror of the social contract.", "The question is not whether Pakistan can afford reform but whether it can afford another decade of drift."] }
      ],
      evidence: ["FBR, SBP, SECP as institutions.", "18th Amendment and NFC Award; provincial sales tax on services.", "IMF programme conditionality on broadening the tax base."],
      pitfalls: ["Avoid precise tax-to-GDP ratios or revenue figures that may change; 'comparatively low by regional standards' is safe.", "Do not promise only spending cuts; the argument needs both revenue and expenditure credibility."],
      keywords: ["tax base", "fiscal capacity", "social contract", "documentation", "equity"]
    },
    {
      id: "t06", title: "Artificial intelligence in public administration: efficiency, ethics and accountability.",
      category: "Technology & Governance", prompt: "‘Artificial intelligence can make government efficient but not accountable.’ Critically examine.",
      fit: "A modern, exam-friendly topic that lets you combine technology policy with constitutional values (fair trial, privacy, information).",
      hook: "A machine can process ten thousand forms in a minute; it cannot explain why it rejected yours.",
      thesis: "AI can substantially improve public administration, but efficiency gains become dangerous without human accountability, legal safeguards and institutional capacity; the answer is not to reject the technology but to govern it.",
      outline: [
        { h: "Introduction", pts: ["From chatbots to fraud detection and flood forecasting, AI is entering government.", "Distinguish efficiency (speed, cost, scale) from accountability (answerability, fairness, due process).", "Thesis: AI can strengthen both, but only under law and design."] },
        { h: "Where AI helps", pts: ["Tax and customs: risk profiling, detection, faster refunds.", "Health and education: diagnostics support, personalised learning.", "Climate and disasters: flood forecasting, early warning, crop advisories.", "Citizen services: grievance handling, translation, entitlement discovery."] },
        { h: "Why efficiency ≠ accountability", pts: ["Opacity of algorithmic decisions (the 'black box') — Art 10A fair trial and Art 4 right to be treated in accordance with law.", "Bias in training data: exclusion of the poor, women and rural citizens.", "Privacy and surveillance risks — Art 14 dignity and privacy; Art 19A access to information."] },
        { h: "Accountability by design", pts: ["Human-in-the-loop: every adverse decision traced to a named officer.", "Explainability and audit; register of automated decisions; appeals to a human body.", "Data protection legislation; procurement rules; security vetting of vendors.", "Capacity: a civil-service AI unit, training, and pilots before nationwide roll-out."] },
        { h: "Conclusion", pts: ["The technology is a tool, not a sovereign.", "Pakistan joined the World Artificial Intelligence Cooperation Organization in 2026 — international cooperation helps, domestic law matters more.", "A state that automates without accountability does not become modern; it merely becomes faster at being unfair."] }
      ],
      evidence: ["Constitution Arts 4, 10A, 14, 19A, 25.", "Pakistan joined the China-proposed World Artificial Intelligence Cooperation Organization (2026).", "Elections Act s.103: EVM/biometric pilot projects only in bye-elections; s.13 results management system.", "Comparators: e-governance initiatives in Estonia and India's digital public infrastructure (as models, not statistics)."],
      pitfalls: ["Do not treat AI as either utopia or apocalypse.", "Avoid pseudo-technical jargon; explain in plain terms what algorithmic bias means.", "Stay on public administration rather than writing a general essay on technology."],
      keywords: ["algorithmic accountability", "due process", "transparency", "human oversight", "digital public infrastructure"]
    },
    {
      id: "t07", title: "Women's political participation: beyond reserved seats.",
      category: "Gender & Politics", prompt: "‘Reserved seats have changed the numbers, not the nature, of women's political participation.’ Evaluate.",
      fit: "Bridges constitutional law (Arts 25, 51, 59, 106), the Elections Act (ss.47, 206) and social analysis.",
      hook: "A reserved seat can open a door; it cannot guarantee that the room inside will listen.",
      thesis: "Reserved seats have been indispensable for women's presence in legislatures, but genuine participation requires tackling electoral access, party structures, money, safety and social norms.",
      outline: [
        { h: "Introduction", pts: ["Pakistan's reserved seats: NA 60 women + 10 non-Muslims; Senate 4 women per province + 1 from ICT; provincial assemblies 66/29/26/11.", "Presence versus power.", "Thesis: quotas are necessary but insufficient."] },
        { h: "What quotas achieved", pts: ["Guaranteed female representation where parties otherwise fielded few women.", "Legislation on women's rights and visibility of women leaders.", "s.206 Elections Act: parties must ensure at least 5% women candidates on general seats — a floor, not a ceiling."] },
        { h: "Where participation still lags", pts: ["Women mostly enter through party lists and rely on party leadership rather than their own constituency base.", "Voter registration and turnout gaps: s.47 special measures where the gap exceeds 10%; s.9 presumption if women's turnout falls below 10%.", "Money and violence: campaign finance, harassment and restrictions on women campaigning.", "Local government: reserved seats exist but local elections are irregular and undervalued."] },
        { h: "How to go beyond numbers", pts: ["Internal party democracy: transparent tickets, training and mentoring.", "Women's safety at polling stations and in public life; code of conduct enforcement.", "Financial inclusion and access to campaign resources.", "Data: gender-disaggregated turnout statements under s.91 and annual ECP publication under s.47.", "Civil society and media scrutiny of substantive representation."] },
        { h: "Conclusion", pts: ["Quotas are a bridge, not a destination.", "Real participation means women are not only present but powerful: they raise money, win general seats and shape agendas.", "Democracy is diminished when half its citizens enter institutions through a side door."] }
      ],
      evidence: ["Constitution Arts 25(1)–(3), 34 (full participation of women), 51(4)–(6), 59, 106.", "Elections Act 2017 ss.9, 47, 91, 206.", "2023 census: population 241.5m; gender gaps in literacy and labour force participation (qualitative)."],
      pitfalls: ["Do not rely on unverified turnout percentages.", "Avoid generalisations about rural or urban women; discuss structural barriers."],
      keywords: ["substantive representation", "descriptive representation", "political finance", "turnout gap"]
    },
    {
      id: "t08", title: "Misinformation and the modern voter: protecting democracy in the digital age.",
      category: "Media & Democracy", prompt: "How can democracies protect themselves against misinformation without choking free speech?",
      fit: "A classic governance dilemma: free speech (Art 19) versus electoral integrity. A good answer proposes a toolbox, not a single hammer.",
      hook: "A lie reaches every phone in a district before the correction leaves the printing press.",
      thesis: "Misinformation corrodes electoral choice, but the remedy must be more speech, better institutions and platform accountability — not the blunt weapon of censorship.",
      outline: [
        { h: "Introduction", pts: ["The electorate now meets elections through screens, not only through rallies.", "Misinformation distorts the 'informed' voter on which democracy depends.", "Thesis: a multi-pronged, rights-respecting response."] },
        { h: "The problem", pts: ["Deepfakes, fake audio, doctored documents and coordinated inauthentic behaviour.", "Foreign interference and bot networks; algorithmic amplifications of outrage.", "Local dynamics: fake news that spreads on WhatsApp and Facebook groups; distrust of institutions.", "Harms: violence, targeting of women and minorities, confusion over polling day and results."] },
        { h: "Why censorship fails", pts: ["Article 19 protects freedom of speech; over-broad blocking invites abuse.", "The state can itself be a source of propaganda; a censor licensing truth is dangerous.", "Speed: takedowns are too late; bans push content underground."] },
        { h: "A rights-respecting toolkit", pts: ["Transparency and election-time Codes of Conduct for platforms (ECP monitors election campaigns — s.234).", "Fact-checking, media literacy in schools and for first-time voters.", "Election Commission communication: clear official channels for results, voter guidance.", "Accountability for coordinated inauthentic conduct, targeted penalties without blanket blocking.", "Digital literacy and access: bridging the gender gap in device and internet use."] },
        { h: "Conclusion", pts: ["Free speech is not the enemy of truth; the absence of institutions is.", "Democracies defeat misinformation the way they do every other threat to election integrity: in daylight, with independent referees and confident citizens."] }
      ],
      evidence: ["Constitution Art 19 (reasonable restrictions) and Art 19A (right to information).", "Elections Act ss.13 (results management), 180 (regulation of publicity), 233 (Code of Conduct), 234 (monitoring).", "Pakistan's 2016 Prevention of Electronic Crimes Act — controversy over its misuse is a useful illustration."],
      pitfalls: ["Don't call for blanket bans on social media or criticise platforms without nuance.", "Keep the focus on election-time misinformation; do not drift into online crime generally."],
      keywords: ["disinformation", "platform accountability", "media literacy", "Article 19"]
    },
    {
      id: "t09", title: "The civil servant in a digital state: neutrality, competence and accountability.",
      category: "Governance & Public Service", prompt: "‘A modern civil servant needs competence more than neutrality.’ Discuss, with reference to a digitalising state.",
      fit: "Directly relevant to an ECP Assistant Election Commissioner: public service values, technology and ethics.",
      hook: "For a century, the civil service's virtue was anonymity; the digital era tests whether it can be anonymous and interoperable at once.",
      thesis: "Competence and neutrality are not rivals: in a digital state, technical skill without impartiality becomes expertise for hire, while impartiality without competence becomes dignified paralysis.",
      outline: [
        { h: "Introduction", pts: ["Public administration is digitising: data, e-services, procurement, election management.", "Define neutrality (political impartiality, merit, fair dealing) and competence (skills, delivery, data literacy).", "Thesis: both are necessary; the balance is the art."] },
        { h: "Why competence matters more than ever", pts: ["Digital systems: procurement, data protection, cyber security.", "Policy problems are technical: tax, energy, flood forecasting, health supply chains.", "Competence prevents misuse of technology that is too complex for oversight."] },
        { h: "Why neutrality is not obsolete", pts: ["Officials who serve every government must not owe personal loyalty to any party.", "Election administration depends on public confidence in impartiality (Arts 218–220).", "Civil servants who bend rules with one government will bend them for another."] },
        { h: "The accountability dimension", pts: ["Digital records make decisions traceable — a promise of accountability.", "But black-box tools can disperse responsibility. Human-in-the-loop and audit needed.", "Whistleblower protection and performance appraisal that rewards service, not sycophancy."] },
        { h: "Counterargument", pts: ["Some argue 'neutrality' protects the incompetent. Rebuttal: neutrality is not inertia; it is impartial judgement exercised with skill."] },
        { h: "Conclusion", pts: ["The modern public servant is a professional and something more: a trustee.", "Competence tells you how to do the job; neutrality tells you for whom — the public, not the party."] }
      ],
      evidence: ["Constitution Arts 218–220 (ECP independence; duty of executive authorities to assist).", "Elections Act s.55 (ECP disciplinary control over election officials), s.10 (contempt).", "Civil Service of Pakistan/core values: merit, impartiality, accountability."],
      pitfalls: ["Do not conflate neutrality with political indifference to injustice.", "Avoid making the essay a personal career statement; keep it analytical."],
      keywords: ["impartiality", "merit", "e-governance", "public trust", "trustee"]
    },
    {
      id: "t10", title: "Economic diplomacy should be the cornerstone of Pakistan's foreign policy.",
      category: "Foreign Policy", prompt: "‘In the twenty-first century, economic diplomacy matters more to Pakistan than strategic geography.’ Discuss.",
      fit: "Lets you use CPEC, SCO, ECO, Gulf ties and the 2025–26 events without listing them mechanically.",
      hook: "Pakistan has long been described as a country of strategic location; location pays only when it is connected, traded and trusted.",
      thesis: "Geography remains an asset, but Pakistan's influence will increasingly depend on its ability to convert location into trade, investment and connectivity through economic diplomacy, without abandoning security interests.",
      outline: [
        { h: "Introduction", pts: ["Classic framing: Pakistan's location made it a frontline state and an ally.", "The twenty-first-century currency is connectivity, capital and trade.", "Thesis: economic diplomacy is the growth frontier of foreign policy, though security remains indispensable."] },
        { h: "From geopolitics to geo-economics", pts: ["CPEC (2015): corridor to Gwadar, energy and infrastructure; phase-II: industry, agriculture, IT.", "SCO and ECO: Pakistan's 2026–27 chairmanships (theme 'Reviving Regionalism for a Resilient ECO').", "Gulf ties: Makkah Joint Defence Agreement 2026 and trade/investment; Saudi, UAE and Qatari capital."] },
        { h: "What economic diplomacy can deliver", pts: ["Market access, exports and investment; remittances and diaspora mobilisation.", "Energy and mineral partnerships; agricultural and water cooperation.", "Digital economy: IT exports, the World Artificial Intelligence Cooperation Organization, youth skills."] },
        { h: "The limits of pure economics", pts: ["Security threats (May 2025 crisis with India; border insecurity) still shape risk perception.", "Domestic bottlenecks: tax, energy cost, regulatory predictability.", "Strategic dependence on any single partner; balancing China, US, Gulf and Europe."] },
        { h: "How to make it work", pts: ["One coordinated economic foreign-policy machinery: MOFA, Commerce, Finance, SIFC.", "Trade and investment treaty discipline; dispute resolution.", "Economic diplomacy as an all-party national project, insulated from domestic politics."] },
        { h: "Conclusion", pts: ["Strategic location is potential; economic diplomacy is performance.", "A country that trades, connects and invents its future will be courted, not merely used."] }
      ],
      evidence: ["CPEC launched April 2015 (Kashgar–Gwadar, about $46bn initial agreements).", "Pakistan–China 75th anniversary 2026; 7th FM Strategic Dialogue, Beijing, January 2026.", "SCO chairmanship 2026–27 (2027 summit in Islamabad; Lahore SCO Tourism and Cultural Capital).", "ECO chairmanship 2026–27; 30th COM, Islamabad, November 2026.", "Makkah Joint Defence Agreement (Pakistan, Saudi Arabia, Türkiye), 7 August 2026.", "Russia–Pakistan economic cooperation programme to 2030 (December 2026)."],
      pitfalls: ["Do not dump every 2026 event into the essay; use 3–4 as evidence.", "Acknowledge security and domestic constraints; 'to what extent' questions reward nuance."],
      keywords: ["geo-economics", "connectivity", "CPEC", "SCO", "investment climate"]
    },
    {
      id: "t11", title: "Does the rules-based international order protect the weak?",
      category: "International Relations", prompt: "‘The rules-based international order exists to protect the strong, not the weak.’ Critically assess.",
      fit: "Tests balance between international law's promise and geopolitics' reality: UN, ICJ, ICC, Gaza, Ukraine, Palestine recognition.",
      hook: "International law speaks in the language of equality; the Security Council votes in the arithmetic of power.",
      thesis: "The rules-based order is neither a shield for all nor a mere fiction: it provides real constraints and arenas for the weak, but those tools remain uneven and vulnerable when the strong decide to ignore them.",
      outline: [
        { h: "Introduction", pts: ["After 1945, the UN Charter outlawed aggression and created the Security Council with a veto.", "The rules-based order includes law (ICJ, ICC), institutions (UN, WTO) and norms (self-determination, human rights).", "Thesis: partial protection, uneven enforcement; worth defending and reforming."] },
        { h: "Where the order protects", pts: ["ICJ and arbitral rulings; international recognition and legitimacy as a weapon of the weak.", "Humanitarian law and global media exposure.", "Small states use law and voice (UNGA, treaty bodies) to constrain stronger neighbours."] },
        { h: "Where the order fails", pts: ["P5 veto and selective enforcement; Gaza and the UNSC; Ukraine.", "Recognition of Palestine by France, the UK, Canada, Australia and others (September 2025) shows both momentum and limits.", "Trade rules and financial institutions shaped by the largest economies; sanctions as instruments of pressure."] },
        { h: "The Global South's stake", pts: ["Pakistan's advocacy for Kashmir; UNSC Resolution 47 (1948) still unimplemented.", "Reform of UNSC, IFIs and WTO to reflect current power.", "Climate justice: COP29 NCQG $300bn; COP31 ended without a cover decision; adaptation finance is a test of the rules-based order."] },
        { h: "Conclusion", pts: ["For weak states the rules-based order is not a luxury; it is their best available defence — and it improves only when they demand it together.", "The real contest is between a law-bound order and a power-bound one; a country like Pakistan has no better cause."] }
      ],
      evidence: ["UN Charter 1945; UNSC P5 veto; UNSC Resolution 47 (Kashmir, 1948).", "ICJ, The Hague (15 judges); ICC (Rome Statute, 2002).", "Palestine recognition wave, September 2025 (France, UK, Canada, Australia, Portugal).", "Gaza ceasefire (10 Oct 2025) and Sharm el-Sheikh summit (13 Oct 2025).", "COP29 NCQG ($300bn a year by 2035); COP31 (Antalya, 2026) without an overarching cover decision."],
      pitfalls: ["Avoid one-sided polemic; name instances where international law actually worked.", "Do not confuse the UN General Assembly with the Security Council."],
      keywords: ["sovereignty", "multilateralism", "UNSC reform", "international law", "Global South"]
    },
    {
      id: "t12", title: "Merit, integrity and accountability: the pillars of a trustworthy public service.",
      category: "Ethics & Governance", prompt: "‘Merit without integrity is dangerous; integrity without merit is ineffective.’ Discuss with reference to public service in Pakistan.",
      fit: "A classic ethics/essay question with direct interview value. Keep examples institutional, not personal.",
      hook: "A brilliant officer who cannot be trusted is a threat; an honest officer who cannot decide is a delay.",
      thesis: "Trustworthy public service requires merit, integrity and accountability working together; Pakistan's reform agenda must institutionalise all three rather than trade one for another.",
      outline: [
        { h: "Introduction", pts: ["Public service is power held in trust.", "Define the three pillars.", "Thesis: they are interdependent; accountability is the bridge."] },
        { h: "Merit without integrity", pts: ["Expertise in service of a faction: capture of regulators, skewed procurement.", "Competence magnifies the damage of corruption.", "Examples: procurement irregularities, ghost employees, 'revolving doors'."] },
        { h: "Integrity without merit", pts: ["Well-meaning officials without technical skill can delay decisions or design bad policy.", "Digital era demands new literacies: data, finance, law, technology.", "Training, performance appraisal and specialist cadres."] },
        { h: "Accountability holds them together", pts: ["Transparency: asset declarations (Elections Act s.137 for legislators), right to information (Art 19A), audit.", "Institutions: NAB, FIA, Ombudsman, Public Accounts Committees, ECP's disciplinary powers over election officials (s.55).", "Incentives: predictable promotion, protection for honest decisions, swift punishment for misconduct."] },
        { h: "Counterpoint & conclusion", pts: ["Reforms fail when they are purely punitive or purely cosmetic.", "A trustworthy civil service is built when the honest are rewarded, the competent are promoted and the corrupt are removed — in that order."] }
      ],
      evidence: ["Constitution Arts 9, 10A, 19A, 25, 240–242.", "Elections Act ss.55, 56, 137, 167–190.", "Institutions: Federal Public Service Commission, NAB, Wafaqi Mohtasib, Auditor-General."],
      pitfalls: ["Do not turn the essay into a corruption rant; identify institutional designs.", "Avoid alleging corruption against named individuals."],
      keywords: ["meritocracy", "probity", "transparency", "institutional design", "public trust"]
    }
  ],

  modelEssays: [
    {
      id: "m1",
      title: "Electoral integrity is the quiet foundation of democratic legitimacy",
      topicId: "t01",
      category: "Polity & Elections",
      note: "Model essay (about 1,060 words). A full-mark answer in the real paper should be around 1,500 words — expand each section with an additional example and deeper explanation in the simulator.",
      paragraphs: [
        { h: "Introduction", text: "Elections are the most visible ritual of democracy: candidates parade through streets, banners cover every wall and polling day produces a photograph that travels around the world. Yet the authority of that photograph depends on something far less visible. A ballot is only a claim to power if the loser can believe the count, if the rules applied to all candidates alike and if the official who announces the result is not suspected of serving one side. Electoral integrity — the patient, technical, often unnoticed work of preparing accurate rolls, enforcing fair rules, counting honestly and adjudicating disputes impartially — is therefore the quiet foundation of democratic legitimacy. Where that foundation is weak, even a landslide is greeted with suspicion; where it is strong, a narrow victory is accepted as the verdict of the people." },
        { h: "What the term means", text: "Electoral integrity begins long before a voter touches a ballot paper. It resides in an electoral roll that includes every eligible citizen and excludes the dead and the duplicate. It continues in the equal treatment of candidates, in enforceable limits on campaign spending and in a media environment that does not belong entirely to the incumbent. On polling day it appears in the secrecy of the ballot, the presence of polling agents and the discipline of officials. It ends only when the final consolidated result is published, and, if necessary, tested before a competent tribunal. Because none of these steps makes a compelling speech or a dramatic headline, they attract little public attention until they fail. That is precisely the paradox of electoral administration: its success is invisible, while its failures can define a political decade." },
        { h: "The constitutional and legal architecture", text: "Pakistan's Constitution recognises the importance of this quiet work. Article 218 establishes an independent Election Commission comprising a Chief Election Commissioner and four members, while Article 219 assigns it the preparation of electoral rolls and the conduct of elections to the Senate, the National Assembly, the provincial assemblies and local governments. Article 220 obliges every executive authority to assist the Commission, a provision designed to prevent the bureaucracy from becoming a silent participant in the contest. The Elections Act, 2017 translates these constitutional commands into operational rules. Section 4 gives the Commission's directions the force of orders of a High Court; section 9 empowers it to declare a poll void for grave illegalities that materially affect the result; and section 10 equips it with the High Court's power to punish contempt. Further provisions reach into the everyday machinery of elections: section 55 places every election official under the Commission's disciplinary control until the returned candidate is notified, section 95 sets out narrow and objective conditions for a recount, and section 98 requires the result to be published within fourteen days of the poll." },
        { h: "Why integrity produces legitimacy", text: "The connection between these technical provisions and political legitimacy is direct. Democracy rests on the willingness of powerful people to lose. A candidate who believes that the referee is neutral, the count is transparent and the appeal is real can accept defeat without concluding that the entire system has been rigged against him. That acceptance is what converts an election from a zero-sum struggle into a mechanism for transferring power without conflict. The same logic works outside the polling station. Citizens who trust the process are more willing to pay taxes, obey laws and participate in public life; investors and foreign partners read clean elections as evidence that a country can be trusted to honour contracts, elections and the law. Integrity is thus not a moral ornament on democracy. It is the infrastructure on which every other democratic claim is built." },
        { h: "Where the strain shows", text: "If the architecture is sound, why does electoral integrity remain contested in Pakistan? Part of the answer lies in trust. Intense polarisation means that every result is interpreted through the lens of loyalty, and a single procedural irregularity can be amplified into a general accusation of rigging. Part of the answer lies in enforcement. Spending limits are difficult to police when campaign finance is opaque and when section 137 asset returns sit on paper while suspicious wealth changes hands in cash. Adjudication is another weak point: election petitions can take months or years, and a timely remedy is often more valuable than a perfect one delivered too late. Participation reveals deeper strains. The law itself acknowledges them: section 47 requires special measures where the difference in registered men and women voters exceeds ten per cent, and section 9 permits the presumption that women were restrained by agreement when their turnout falls below ten per cent of votes polled. A democracy that struggles to deliver half its citizens to the polling station cannot claim that its mandate is complete." },
        { h: "Making integrity visible", text: "The remedies are neither mysterious nor beyond Pakistan's administrative capacity. They begin with appointments. The 12-member parliamentary committee established by Article 213, with equal representation from the Treasury and the Opposition and one-third of its membership from the Senate, is an attempt to make the Commission's leadership the product of consensus rather than conquest. They continue with transparency. Section 13's requirement that presiding officers take a snapshot of the result of the count and transmit it as soon as connectivity is available is a small clause with large consequences: it creates a contemporaneous record and narrows the space for disputes. Technology such as electronic voting or biometric verification, which section 103 allows only as pilot projects in bye-elections, can help only if it is introduced with public testing and a paper trail. Above all, integrity becomes visible when consequences are real: when spending caps are enforced, when asset returns are audited, when references under section 234 monitor conduct during the campaign and when election petitions are decided within the time the law allows." },
        { h: "Conclusion", text: "Electoral integrity is a slow virtue. It is built by thousands of officials who check lists, stamp papers, count ballots in front of watching agents and decline the temptation to tilt the scale. That is why it is called quiet. Yet it is the only foundation on which noisy politics can safely rest. Pakistan does not need more election laws so much as it needs the habit of obeying the ones it has, and the Commission's own recruitment of officers who can administer those laws without fear is part of that habit. A democracy is never more mature than its polling day; and its polling day is never more trustworthy than the administration that stands behind it." }
      ]
    },
    {
      id: "m2",
      title: "Artificial intelligence in public administration: efficiency, ethics and accountability",
      topicId: "t06",
      category: "Technology & Governance",
      note: "Model essay (about 940 words). Built around the official skills of logical sequencing, research-based knowledge and expression. Expand with one more concrete case study to reach the 1,500-word requirement.",
      paragraphs: [
        { h: "Introduction", text: "A citizen uploads a photograph of a damaged road to a municipal complaint portal and receives a computer-generated reply within seconds; a tax officer in Islamabad is guided by an algorithm to a suspicious invoice before the refund leaves the treasury; a provincial disaster agency relies on a rainfall model to warn villages of a flood. Artificial intelligence has ceased to be a laboratory curiosity and has become part of the daily grammar of government. The promise is attractive, especially for a state that has long struggled with limited capacity: faster service, lower costs and decisions informed by patterns no official could detect. The danger is equally real. A machine can process ten thousand applications in a minute, but it cannot explain why it rejected yours, and it cannot be voted out. The task of public administration is therefore not to choose between efficiency and accountability, but to design AI so that efficiency serves accountability instead of replacing it." },
        { h: "Why efficiency is appealing", text: "The case for AI in administration starts with scale. Governments handle enormous volumes of forms, payments, records and complaints with staff that is often insufficient and under-trained. Machine learning can classify documents, detect fraudulent claims, predict demand for public services and route grievances to the right department. In health, image-recognition tools can support screening where specialists are scarce. In education, adaptive software can tailor exercises to pupils who have no private tutor. In agriculture, forecasts and advisories can reach smallholders through mobile phones, and in disaster management, models that combine rainfall, river levels and satellite imagery can save lives in a country where floods have repeatedly caused national emergencies. In each case, the gain is not simply speed; it is the possibility of extending a minimum quality of service to citizens who are otherwise at the back of every queue." },
        { h: "Why efficiency is not accountability", text: "Yet efficiency and accountability are not synonyms, and the gap between them is exactly where risk enters. An algorithm is opaque by nature: even its designers may struggle to explain how thousands of weights and thresholds produced a particular decision. For a citizen whose disability allowance is rejected or whose tax assessment is flagged, an unexplained decision violates a basic principle of justice: the right to know the reason and to have it tested before an impartial decision-maker. Article 10A of the Constitution, inserted in 2010, articulates a standard developed for human officials: a person is entitled to a fair trial and due process. It would be a strange constitutional retreat if the most consequential administrative decisions were made by systems that no one can question." },
        { h: "Ethical risks beyond legality", text: "Even a legally compliant system raises ethical questions. Algorithms learn from historical data, and historical data is soaked in inequality. A policing tool trained on records from affluent neighbourhoods may over-patrol the poor; a credit-scoring model that treats irregular informal income as failure may exclude precisely the citizens that public services exist to protect. Then there is privacy. Government databases hold the most intimate information a citizen possesses — identity, health, taxes, land, family. Automated surveillance or the sale of data to private vendors can turn a service into an instrument of control, offending Article 14's protection of dignity. Across Pakistan, access to the internet and digital devices remains uneven, and a state that automates without addressing the digital divide may make its services more efficient for the educated urban minority and more distant for the rest." },
        { h: "Designing accountability in", text: "None of these dangers argues for rejecting the technology. It argues for governing it. The first principle is to keep a human in the loop: every adverse decision should remain attributable to a named official who has the authority, the information and the duty to reconsider it. The second is explainability and audit. Public bodies should keep a register of automated decision systems, describe what they do in plain language, and subject them to independent review for bias and error. The third is law and procurement. Data protection legislation, cyber-security requirements and transparent tendering should be in place before systems are deployed, not after the vendor has locked the state into its platform. The fourth is sequence: pilot projects, published evaluations and staged roll-outs, much like section 103 of the Elections Act, which restricts electronic voting and biometric verification to carefully observed pilot projects rather than a nationwide leap. The fifth is capacity. A civil-service unit staffed by people who understand both administration and data — and who are trained to challenge a vendor's claims — is now a basic requirement of a modern state." },
        { h: "Pakistani context and international cooperation", text: "Pakistan does not need to solve this problem alone. Its decision to join the China-proposed World Artificial Intelligence Cooperation Organization in 2026 reflects a turn toward partnerships that could bring investment, standards and technical assistance. Regional and international cooperation can lower costs and spread expertise, but it cannot substitute for domestic accountability. A government that cannot explain an algorithm to its own judges and citizens has not gained capacity; it has merely imported opacity. The legal vacuum also carries risk: without clear rules on data, liability and oversight, the most useful applications will be the slowest to arrive, while the least accountable ones will proliferate." },
        { h: "Conclusion", text: "AI in public administration should be used the way a careful physician uses a powerful drug: with a measured dose, constant monitoring and a human hand ready to stop the treatment. The state's objective is not to automate itself out of responsibility but to free its officials from drudgery so that they can exercise judgement where judgement matters. Efficiency is the promise of artificial intelligence; accountability is the price of legitimacy. Only a government that is willing to pay that price deserves the gains the technology offers." }
      ]
    }
  ]
};
