/* AEC Prep — Interview Room data.
   Official facts are limited to what ECP has published (2026 advertisement and
   the 2025-cycle notices). Everything else — approach notes, STAR guide, mock
   sets, scoring guide — is original practice material, not an ECP interview
   disclosure. Facts checked against the 2026 consolidated Constitution and the
   Elections Act 2017 (as modified to 5 August 2023) on 26 December 2026. */
window.AEC_INTERVIEW = {
  updated: "26 December 2026",
  categories: [
    { key: "ecp", name: "ECP & Elections", icon: "ballot", blurb: "The Commission, your role, field challenges and election law in practice." },
    { key: "law", name: "Constitution & Law", icon: "scale", blurb: "Constitutional text, the 27th Amendment and dispute resolution." },
    { key: "current", name: "Current Affairs", icon: "globe", blurb: "2025–26 foreign policy, economy, climate and security — frozen at 26 Dec 2026." },
    { key: "situational", name: "Situational Judgement", icon: "alert", blurb: "Field dilemmas and ethical decisions. Use the law, then judgement." },
    { key: "behavioural", name: "Behavioural / HR", icon: "users", blurb: "Your record, temperament and motivation. Answer with evidence." },
    { key: "governance", name: "Governance & Pakistan", icon: "landmark", blurb: "Public service values, local government, civic education and Balochistan." }
  ],

  overview: {
    intro: "The interview is the final filter after the MCQ screening test and the English essay. In the 2025 cycle, five candidates per quota seat were shortlisted for interview on the cumulative marks of the MCQs and essay, subject to at least 50% in the essay. For 2026 the advertisement states only that shortlisted candidates will be called for test/interview — check the official notice for final-stage weights.",
    official: [
      "The 2026 advertisement says only shortlisted candidates will be called; no TA/DA is admissible.",
      "In the 2025 AEC cycle: 60% to qualify in the MCQs, 15 candidates per seat were called for the essay, and 5 per seat were called for interview on cumulative MCQ + essay marks (essay minimum 50%).",
      "Proof of degree and other documents is required at the interview if shortlisted — keep originals and attested copies ready.",
      "Candidates already in government or semi-government service must apply through proper channel.",
      "The post is regular, BS-17, with liability to serve anywhere in Pakistan; the 2026 vacancy is advertised against Balochistan domicile quotas."
    ],
    boardNote: "ECP does not publish its interview board composition, marking sheet or past interview questions. Public-service boards in Pakistan typically probe your motivation, subject knowledge, situational judgement and temperament. The questions and frameworks below prepare you for that style without pretending to be a leaked script.",
    star: {
      title: "The STAR + L framework for behavioural answers",
      note: "Aim for 90–120 seconds per answer. One concrete example is stronger than three vague ones.",
      steps: [
        { letter: "S", name: "Situation", desc: "Set the scene in one or two lines: where, when, what was at stake." },
        { letter: "T", name: "Task", desc: "State your specific responsibility — even if you had no formal authority." },
        { letter: "A", name: "Action", desc: "Spend most of your answer here. Say what YOU did, in sequence, and why." },
        { letter: "R", name: "Result", desc: "Give the outcome honestly. Quantify if you can verify it; otherwise describe the change." },
        { letter: "L", name: "Learning", desc: "Close with one line on what you would do differently or carry forward." }
      ]
    },
    method: [
      { title: "Listen fully, then answer", text: "Do not start planning while the member is still speaking. Pause for a second, repeat the question in your own words if it is layered, then answer." },
      { title: "Structure out loud", text: "Signpost: 'There are two parts to this…' or 'My view rests on three points…'. Structure is half of what a board remembers." },
      { title: "Law first, judgement second", text: "For ECP and legal questions, anchor your answer in the Constitution or the Elections Act, then explain what you would do as an officer. Do not invent sections or timings." },
      { title: "Use the honesty ladder", text: "If you know it, answer precisely. If you partly know it, say what you know and flag what you would verify. If you do not know, say so plainly and say how you would find out. Never bluff a number, a section or an event." },
      { title: "Stay neutral on politics", text: "Do not criticise or praise named politicians or parties. Discuss rules, institutions and verifiable events. An election officer's value is credible neutrality." },
      { title: "Keep your examples real", text: "Prepare five stories before the interview: a pressure deadline, a conflict in a team, an ethical refusal, a mistake, and an initiative. All behavioural answers should draw from them." }
    ],
    pitfalls: [
      "Reciting a memorised paragraph. Boards interrupt; know your points, not a script.",
      "Arguing with a board member or becoming defensive. Treat a challenge as an invitation to reason.",
      "Making policy promises beyond an AEC's authority. Speak about what you would implement under the Commission's directions.",
      "Saying 'I will do anything for the country' without substance. Tie commitment to specific readiness: field postings, security protocols, long hours during elections.",
      "Criticising a previous employer, teacher or colleague.",
      "Giving an opinion on a sub judice matter, a pending bill as if it were law, or a disputed political controversy."
    ],
    questionsForBoard: [
      "Which field functions of an AEC does the Commission prioritise in a general election? (Only if invited to ask.)",
      "What training and orientation is planned for newly appointed Assistant Election Commissioners?",
      "If you have no question, thank the board sincerely and leave. A forced question is worse than none."
    ],
    finalWeek: [
      "Revise your own application: degrees, experience letters, domicile, CNIC and dates must match exactly.",
      "Re-read the Constitution Articles 213–226 and Elections Act sections listed in the Final 48 hours sheet.",
      "Prepare your 2-minute introduction and five STAR stories; rehearse aloud with a friend or on camera.",
      "Read the ECP's latest three press releases and the 2026-cycle notices on the job portal.",
      "Plan practicalities: documents, travel, dress formal, arrive early. Check whether call letters are online only."
    ]
  },

  bank: [
    /* ------------------------------ ECP & ELECTIONS ------------------------------ */
    {
      id: "int-ecp-01", cat: "ecp",
      q: "Why do you want to join the Election Commission of Pakistan as an Assistant Election Commissioner?",
      approach: [
        "Open with purpose, not perks: credible elections are the mechanism that lets a democracy transfer power without conflict, and the ECP is the constitutional custodian of that process (Arts 218–219).",
        "Show that you understand the actual job: an AEC is a BS-17 field officer — voter registration, delimitation support, training and supervision of polling staff, enforcement of the Code of Conduct, logistics, result transmission and complaint handling — exercised under the Commission's directions (Elections Act ss.4, 55).",
        "Give evidence of the temperament the job demands: accuracy with records, impartiality in disputes, calm under pressure, ability to coordinate with district administration and security agencies without becoming anyone's partisan.",
        "Address service conditions plainly: this is a regular post, and you are ready for field postings anywhere in Pakistan, including sensitive districts. The 2026 vacancy is advertised against Balochistan domicile quotas.",
        "Close with the neutrality clause in spirit: fairness that a losing candidate can see and accept."
      ],
      avoid: "Leading with 'a stable government job', prestige or work-life balance; or making hostile remarks about any party."
    },
    {
      id: "int-ecp-02", cat: "ecp",
      q: "What is the constitutional position of the Election Commission, and what does Article 219 require it to do?",
      approach: [
        "Article 218 constitutes the Commission: the Chief Election Commissioner (its Chairman) and four members, one from each province; Art 218(3) makes it the Commission's duty to organise and conduct elections and to ensure they are held honestly, justly, fairly and in accordance with law, guarding against corrupt practices.",
        "Article 219 lists the functions: prepare and revise electoral rolls for the National Assembly, Provincial Assemblies and local governments; organise and conduct elections to the Senate and fill casual vacancies; hold general elections to the National Assembly, Provincial Assemblies and local governments; appoint Election Tribunals; and perform other functions specified by Act of Parliament.",
        "Article 220 obliges every executive authority in the Federation and the Provinces to assist the Commission. Article 222 lets Parliament legislate on delimitation, electoral rolls, election petitions and corrupt practices without abridging the Commission's powers; the Elections Act 2017 is that law.",
        "As an AEC, you exercise these functions on the Commission's behalf at field level, strictly under its directions — not by personal authority."
      ],
      avoid: "Listing local government as separate from Art 219, or saying the ECP only conducts general elections."
    },
    {
      id: "int-ecp-03", cat: "ecp",
      q: "How independent is the Election Commission in law, and how is that independence protected?",
      approach: [
        "Appointment (Art 213): the Prime Minister, in consultation with the Leader of the Opposition in the National Assembly, forwards three names to a 12-member Parliamentary Committee (one-third from the Senate, 50% Treasury and 50% Opposition based on strength in Parliament) for hearing and confirmation of one name; if there is no consensus, each forwards a separate list. If the NA is dissolved when the office of CEC falls vacant, the Committee consists of Senate members only. CEC age ceiling 68; members 65.",
        "Tenure: five years (Art 215); two members retire after 2.5 years and two after the next 2.5 years; a vacancy must be filled within 45 days; removal is only in the manner provided for a Supreme Court judge (Art 209); no office of profit and a two-year cooling-off (Art 216); the most senior member in age acts as CEC when the office is vacant (Art 217).",
        "Functional protection: directions of the Commission are executed as if they were orders of the High Court (s.4); contempt power equal to the High Court (s.10); election officials remain under the Commission's disciplinary control until the returned candidate is published, with the Commission deemed the competent authority (s.55).",
        "But independence is not unaccountability: the Commission decides by majority (s.3), reports annually to Parliament (s.16), and its decisions are subject to appeal or election petition where the law provides."
      ],
      avoid: "'The ECP can do anything' or 'nobody can question the ECP'. Independence is a legal shield plus accountability to law."
    },
    {
      id: "int-ecp-04", cat: "ecp",
      q: "How does the ECP prepare for a general election?",
      approach: [
        "Legal preparation: an Action Plan at least four months before an election due on expiry of an Assembly's term (s.14); delimitation after every census (ss.17–20, with population variation ordinarily not exceeding 10%); electoral roll revision (ss.25–47).",
        "Institutional preparation: appoint District Returning Officers (s.50), Returning Officers (s.51) and Presiding Officers (s.53); train officials and enforce discipline (ss.55–56); publish the Election Programme within 7 days, with nominations by the 6th day and scrutiny on the 8th day (s.57).",
        "Campaign conduct: notify the Code of Conduct in consultation with political parties (s.233); deploy monitoring teams (s.234); scrutinise nomination papers (s.62); appoint appellate tribunals (s.63); enforce expense limits and bank-account rules (ss.132–134).",
        "Operational preparation: ballot printing and logistics, results management with snapshots from polling stations (s.13), poll hours of at least eight hours (s.70), security coordination, complaint handling within 7 days (s.15), and postal-ballot arrangements (s.93).",
        "What 2026 has not announced: any specific shortlisting or test arrangement for this vacancy. Do not speculate on dates."
      ],
      avoid: "Guessing the date of the 2026 test or claiming ECP has announced a 2026 syllabus."
    },
    {
      id: "int-ecp-05", cat: "ecp",
      q: "A political party publicly accuses the ECP of bias. How would you respond as an AEC?",
      approach: [
        "Separate the allegation from a legal grievance. Listen and record the specific complaint; explain the proper forum — a complaint under s.15 within 7 days for violations, representation to the Commission, or an election petition under s.139 after the result (only by a candidate).",
        "Do not debate publicly or on social media. Only the Commission or its authorised spokesperson states the Commission's position.",
        "Verify facts from the record — result forms, snapshots, polling-station statements, deployment and disciplinary records — and correct any genuine operational error within your authority.",
        "Ensure equal treatment: apply the Code of Conduct and the law identically to every party and candidate.",
        "Forward the matter promptly through the proper channel with a written note, and preserve the record. Neutrality must be both real and visible."
      ],
      avoid: "Arguing back on television, dismissing the complaint before checking the record, or saying 'the ECP never makes mistakes'."
    },
    {
      id: "int-ecp-06", cat: "ecp",
      q: "What are the biggest challenges to free and fair elections in Pakistan, and what can the ECP realistically do?",
      approach: [
        "Trust deficit and polarisation: every procedural flaw is read as rigging. ECP can respond with timely transparency — count snapshot (s.13), provisional result excluding postal ballots (s.92), publication of returned candidates within 14 days (s.98) and the annual report (s.16).",
        "Money and campaign finance: expense limits (s.132: Rs 1.5m Senate, Rs 10m NA, Rs 4m PA), dedicated bank accounts before scrutiny (s.133), Form C returns (s.134), annual asset statements by 31 December (s.137), disclosure of donors giving Rs 1 million or more (s.211).",
        "Participation gaps: women's turnout — s.9 permits a presumption of restraint where turnout is below 10% of votes polled; s.47 requires special measures where the registered gender gap exceeds 10%; s.91 requires gender-disaggregated statements; s.206 requires at least 5% women candidates on general seats. Also accessibility for persons with disabilities and young-voter registration.",
        "Security and logistics: training and discipline (ss.53, 55), contingency planning, fresh polls where proceedings are disrupted (s.88), and technology pilots kept under review (s.103).",
        "Timely justice: election tribunals under s.140 and appeals within 180 days under s.155 (as amended in 2023); the pending 2026 bill would move Supreme Court references to the Federal Constitutional Court."
      ],
      avoid: "Putting all blame on one party or on the ECP; or suggesting the ECP can fix problems that need Parliament, courts, parties and civil society."
    },
    {
      id: "int-ecp-07", cat: "ecp",
      q: "What does the legal framework do to advance women's participation in elections?",
      approach: [
        "Voting side: s.9 — a poll can be declared void where there is an agreement restraining women from voting; where women's turnout is below 10% of total votes polled, such restraint may be presumed; action must be taken within 60 days of publication of the returned candidate. s.47 — annual publication of disaggregated data and special measures where the gender gap exceeds 10% in a constituency. s.91 — Presiding Officer prepares a gender-disaggregated turnout statement.",
        "Candidate side: reserved seats — 60 women in the National Assembly, 10 non-Muslim seats (Arts 51); 4 women per province plus 1 woman from ICT in the Senate (Art 59, 96 total); provincial reserved seats under Art 106. Parties submit priority lists (s.104), so the next candidate on the list fills a vacancy (Art 224(6)).",
        "General seats: s.206 requires parties to field at least 5% women candidates on general seats.",
        "Beyond law: security at polling stations, separate facilities and female polling staff, social norms, campaign finance and party democracy decide whether presence becomes power. As an AEC, you would use the s.47 data and district-level coordination to act where gaps are persistent."
      ],
      avoid: "Claiming quotas alone guarantee meaningful participation; or quoting outdated seat totals (the NA total is 336, not 342)."
    },
    {
      id: "int-ecp-08", cat: "ecp",
      q: "Explain how the Chief Election Commissioner is appointed.",
      approach: [
        "The Prime Minister, in consultation with the Leader of the Opposition in the National Assembly, forwards three names to a 12-member Parliamentary Committee constituted by the Speaker; if there is no consensus, each forwards a separate list of three names.",
        "Composition: 50% from the Treasury and 50% from the Opposition (based on strength in Parliament), and one-third from the Senate.",
        "The Committee hears and confirms one person. If the National Assembly is dissolved when the office falls vacant, the Committee consists of Senate members only; Cabinet confirmation is not required.",
        "Qualifications (Art 213(2)): a person who has been a Judge of the Supreme Court, or a senior civil servant (at least 20 years under a Federal or Provincial Government, retired in BPS-22 or above), or a technocrat (a degree requiring at least 16 years of education recognised by HEC and 20 years' experience including a record of achievement); age not more than 68.",
        "Oath under Art 214 before the Chief Justice of Pakistan; term five years (Art 215); removal in the manner provided for a Supreme Court judge (Art 209)."
      ],
      avoid: "Saying a High Court judge alone qualifies for CEC (the text says has been a Judge of the Supreme Court — members may be former High Court judges), or inventing a 60-day confirmation deadline."
    },
    {
      id: "int-ecp-09", cat: "ecp",
      q: "What is the role of a caretaker government during the election period?",
      approach: [
        "Constitutional basis: Art 224(1A) — on dissolution or completion of term, the President/Governor appoints a caretaker Cabinet in consultation with the outgoing PM/CM and Leaders of the Opposition.",
        "Deadlock: if the PM/CM and the Leader of the Opposition do not agree within 3 days, each sends 2 nominees to a committee (8 members in the NA, 6 in a provincial assembly, equal Treasury and Opposition); the committee decides within 3 days; if it also fails, the Election Commission decides within 2 days (Art 224A).",
        "Limits (s.230 Elections Act): day-to-day functions only; assist the Commission; impartial; no major policy decisions, no major international agreements, no major appointments or promotions, and no transfers except with the Commission's approval.",
        "Ineligibility: the caretaker PM, CMs and their immediate family (spouse and children) cannot contest the immediately following elections (Art 224(1B)).",
        "Why it matters: an unelected administration must not become a player in the contest it is meant to facilitate."
      ],
      avoid: "Saying the caretaker government can govern normally, or that the ECP runs the government during the caretaker period."
    },
    {
      id: "int-ecp-10", cat: "ecp",
      q: "How are reserved seats for women and non-Muslims filled, and are such seats enough?",
      approach: [
        "Numbers: National Assembly — 60 women and 10 non-Muslims out of 336 (266 general). Senate — each province's 23 includes 4 women and 1 non-Muslim; ICT's 4 include 1 woman. Provincial assemblies — reserved seats under Art 106 (Punjab 66 women + 8 non-Muslims; Sindh 29 + 9; KP 26 + 4; Balochistan 11 + 3).",
        "Mechanism: political parties submit lists in order of priority for reserved seats; allocation follows party strength; lists cannot be changed after the submission deadline (s.104). A vacancy is filled by the next person on the party list (Art 224(6)).",
        "Assessment: reserved seats guarantee presence and have produced meaningful representation, but beneficiaries depend on party leadership rather than a constituency; substantive influence requires general-seat candidates (s.206 requires at least 5% women candidates), internal party democracy, money and safety.",
        "As an officer, your role is procedural neutrality: correct list handling, timely publication and protecting every voter's right to vote."
      ],
      avoid: "Using old numbers (342 NA, 104 Senate), or suggesting reserved seats are filled by direct election."
    },
    {
      id: "int-ecp-11", cat: "ecp",
      q: "Technology in elections: what do sections 13, 94 and 103 allow, and what are the risks?",
      approach: [
        "s.13 — Results Management System: the Presiding Officer takes a snapshot of the result of the count and transmits it as soon as connectivity is available. It creates a contemporaneous, auditable record.",
        "s.103 — Electronic voting machines and biometric verification may be used in pilot projects only in bye-elections, on conditions notified by the Commission.",
        "s.94 — Overseas Pakistanis may vote through pilot projects in bye-elections; it is not a general voting mechanism yet.",
        "Benefits: fewer transcription errors, faster consolidation, better participation, verifiable trail. Risks: connectivity gaps (the law itself says 'as soon as connectivity is available'), cybersecurity, vendor lock-in, accessibility for persons with disabilities, cost, and public trust.",
        "Safeguards: transparency, stakeholder testing, paper trail, published evaluations, trained staff, and legal limits respected rather than bypassed."
      ],
      avoid: "Claiming EVM or overseas voting is in general use, or suggesting an AEC can decide on technology independently of the Commission and the law."
    },
    {
      id: "int-ecp-12", cat: "ecp",
      q: "Explain the ECP's power to declare a poll void under section 9. Why is the 60-day limit important?",
      approach: [
        "Grounds: grave illegalities or violations of the law materially affecting the result of the election, or an agreement or understanding restraining women from voting (and where women's turnout is below 10% of total votes polled, such restraint may be presumed).",
        "The Commission may exercise the power before the expiry of 60 days after publication of the name of the returned candidate. If it does not decide within that period, the election becomes final and can be challenged only by an election petition.",
        "The time limit balances two values: correcting a flawed poll and giving the returned candidate finality so the constituency is not left without representation indefinitely.",
        "This is different from a fresh poll at a polling station under s.88 (stopping a poll on polling day) and from an election petition under s.139 before an Election Tribunal."
      ],
      avoid: "Saying the power can be used at any time after the result, or confusing it with s.88."
    },
    {
      id: "int-ecp-13", cat: "ecp",
      q: "What is the Elections (Amendment) Bill, 2026, and what is its status?",
      approach: [
        "It was passed by the National Assembly in January 2026 and sent to the Senate; as of November–December 2026 it was still before the Senate Standing Committee on Law and Justice. It is not law.",
        "It would substitute the Federal Constitutional Court for the Supreme Court in several provisions of the Elections Act — for example, references concerning the declaration of a poll void (s.9), party affiliation, reserved-seat list changes (s.104), election appeals (s.155) and other matters such as ss.66, 202 and 212.",
        "Why it matters: the 27th Amendment created the FCC and made its decisions binding on all courts including the Supreme Court (Art 189). This bill would align election-law references with that new structure if enacted.",
        "For now, prepare from the Elections Act as modified up to 5 August 2023, and say clearly in any interview that the bill is pending."
      ],
      avoid: "Stating the bill as law or guessing whether the Senate will pass it."
    },

    /* ------------------------------ CONSTITUTION & LAW ------------------------------ */
    {
      id: "int-law-01", cat: "law",
      q: "Explain Article 63A (disqualification on grounds of defection). How did the 27th Amendment change it?",
      approach: [
        "Grounds against a member of a Parliamentary Party: resigning from the party or joining another Parliamentary Party; or voting or abstaining contrary to the party's direction on (i) election of the PM or CM, (ii) a vote of confidence or no-confidence, or (iii) a Money Bill or a Constitution (Amendment) Bill.",
        "Process: the Party Head may declare the member defected in writing after giving the member an opportunity to show cause; a copy goes to the Presiding Officer, the CEC and the member. The Presiding Officer refers the declaration to the CEC within 2 days (deemed if he fails; the CEC lays it before the Commission). The Commission decides to confirm or otherwise within 30 days of receipt by the CEC. If confirmed, the seat falls vacant.",
        "Appeal: any party aggrieved may appeal to the Federal Constitutional Court within 30 days; the FCC decides within 90 days. The 27th Amendment replaced the Supreme Court with the FCC as the appellate forum.",
        "Exceptions and consequences: Art 63A does not apply to the Speaker or Chairman of a House; if confirmed, the member ceases to be a member and the seat becomes vacant; the member is disqualified under Art 63(1)(p) (disqualification under any law in force)."
      ],
      avoid: "Inserting a 7-day show-cause or reply period — the text only requires an opportunity to show cause; and do not say the appeal goes to the Supreme Court."
    },
    {
      id: "int-law-02", cat: "law",
      q: "What did the 27th Amendment (2025) change in the constitutional system?",
      approach: [
        "It created the Federal Constitutional Court (new Arts 175A–175K): composition with equal judges from each province and at least one from the Islamabad High Court; qualifications in Art 175C; retirement at 68 and a 3-year term for the Chief Justice (Art 175I).",
        "Jurisdiction: inter-government disputes with declaratory judgments only (Art 175E(1)–(2)); fundamental-rights writ jurisdiction on an application by a person (175E(3)); appeals from High Courts (175F); review (175G); advisory jurisdiction on references by the President (175H). Pending Supreme Court matters falling in this jurisdiction were transferred to the FCC.",
        "Article 189: FCC decisions bind all courts including the Supreme Court; Supreme Court decisions bind all courts except the FCC.",
        "Related changes: defection appeals go to the FCC (63A); where the Federal Government declares a party prejudicial to sovereignty or integrity, the matter is referred to the FCC within 15 days (17(2)); the Supreme Judicial Council is reconstituted (Art 209); the COAS is concurrently Chief of Defence Forces and the office of the Chairman Joint Chiefs of Staff Committee was abolished from 27 November 2025 (Art 243); public service commission provisions were adjusted (Art 242).",
        "Institutionally: it re-ordered the relationship between the Supreme Court, the new FCC, the provinces and the political branches. For ECP officers, it matters chiefly for election appeals and constitutional references."
      ],
      avoid: "Saying the FTC/FCC replaced the Supreme Court generally — the Supreme Court remains, with its jurisdiction redistributed — or claiming the 27th Amendment changed the ECP's composition."
    },
    {
      id: "int-law-03", cat: "law",
      q: "How do decisions of the Federal Constitutional Court and the Supreme Court interact under Article 189?",
      approach: [
        "Article 189(1): decisions of the Federal Constitutional Court are binding on all courts in Pakistan, including the Supreme Court.",
        "Article 189(2): decisions of the Supreme Court on a question of law are binding on all other courts in Pakistan except the Federal Constitutional Court.",
        "This is a hierarchy of precedent with the FCC at the apex on constitutional matters assigned to it, while the Supreme Court remains the apex for the rest.",
        "Practical effect: where a matter falls within FCC jurisdiction, a High Court or the Supreme Court follows FCC law; the two courts may diverge only because they exercise distinct jurisdictions."
      ],
      avoid: "Reciting the old rule that Supreme Court decisions bind every court without exception."
    },
    {
      id: "int-law-04", cat: "law",
      q: "What are the constitutional timelines for holding a general election, announcing results, and holding bye-elections?",
      approach: [
        "General election (Art 224(2)): if the Assembly is dissolved, election within 90 days after dissolution, and results declared not later than 14 days after the conclusion of the polls.",
        "Art 224(1): a general election to an Assembly is held within 60 days immediately following the day its term is due to expire, unless the Assembly is sooner dissolved. Read this clause together with clause (2) — the post-18th Amendment text is awkwardly drafted, and the widely examined rule for a dissolved Assembly is 90 days.",
        "Bye-election (Art 224(4)): if a seat (other than by dissolution) becomes vacant not later than 120 days before the term of the Assembly is due to expire, a bye-election is held within 60 days of the vacancy.",
        "Senate (Art 224(3) and (5)): retirement elections are held not earlier than 30 days immediately before the vacancies occur; a casual vacancy is filled within 30 days.",
        "Reserved seats (Art 224(6)): vacancy filled by the next person on the party list."
      ],
      avoid: "Saying the election must be held 60 days before the term expires — that was the pre-2010 position."
    },
    {
      id: "int-law-05", cat: "law",
      q: "Why are election disputes decided only through election petitions? Explain the route.",
      approach: [
        "Constitutional basis: Art 225 — no election to a House or a Provincial Assembly can be called in question except by an election petition presented to such tribunal and in manner determined by Act of Parliament.",
        "Elections Act: s.139 — only a candidate at the election may file an election petition; s.140 — the Election Tribunal is a judge of a High Court (for Assembly/Senate elections); s.154 — powers and reliefs (dismiss, declare the returned candidate's election void, declare another candidate elected, or void the election as a whole); s.156 — grounds.",
        "Appeal: s.155 — appeal against the Tribunal's final decision lies to the Supreme Court within 30 days; under the 2023 amendment the Supreme Court decides within 180 days. The pending 2026 bill would substitute the Federal Constitutional Court as the appellate forum.",
        "Rationale: an election result should not be unsettled by every citizen's petition; the restriction to candidates prevents frivolous challenges by non-contestants, while the short statutory deadlines protect finality."
      ],
      avoid: "Saying any voter can file an election petition, or confusing an election petition with a complaint under s.15."
    },
    {
      id: "int-law-06", cat: "law",
      q: "What does Article 17(2) say about political parties and the Federal Constitutional Court?",
      approach: [
        "Every citizen not in the service of Pakistan has the right to form or be a member of a political party, subject to reasonable restrictions imposed by law in the interest of the sovereignty or integrity of Pakistan.",
        "Where the Federal Government declares that a political party has been formed or is operating in a manner prejudicial to the sovereignty or integrity of Pakistan, it must refer the matter to the Federal Constitutional Court within 15 days of the declaration.",
        "The Federal Constitutional Court's decision on that reference is final.",
        "Article 17(3) requires every political party to account for the source of its funds in accordance with law; the Elections Act (ss.200–211) provides the detailed regime — enlistment, intra-party elections and audited accounts.",
        "The 27th Amendment substituted the Federal Constitutional Court for the Supreme Court as the forum for this reference."
      ],
      avoid: "Saying the Federal Government may ban a party by its own declaration alone."
    },
    {
      id: "int-law-07", cat: "law",
      q: "Which court enforces fundamental rights after the 27th Amendment? Compare the High Court and the Federal Constitutional Court.",
      approach: [
        "High Courts retain writ jurisdiction under Art 199 against authorities of the Federation, a Province or a local authority — including mandamus, certiorari, prohibition, quo warranto and habeas corpus. Art 175E(3) opens with 'without prejudice to Article 199'.",
        "The Federal Constitutional Court also has writ power under Art 175E(3) where a question of public importance involving enforcement of fundamental rights is raised, but only on an application filed by a person.",
        "Appeals from High Court judgments under Art 199 go to the FCC only if the FCC grants leave; there are exceptions such as rent and family matters (except guardianship) (Art 175F).",
        "Practical route: an aggrieved person usually approaches the High Court under Art 199; a matter of public importance concerning fundamental rights may go to the FCC."
      ],
      avoid: "Saying the FCC has replaced the High Court's writ jurisdiction."
    },
    {
      id: "int-law-08", cat: "law",
      q: "What is the difference between a corrupt practice and an illegal practice under the Elections Act?",
      approach: [
        "Corrupt practice (s.167): bribery, personation, undue influence, capturing a polling station or booth, tampering with ballot papers or results, making false statements or declarations, asking for votes on the ground of religion, province, community, race, caste, tribe or gender, and contravening the election-expense limit (s.132). Penalty (s.174): up to 3 years' imprisonment, fine up to Rs 100,000 or both.",
        "Illegal practice (s.175): disorderly conduct near a polling station, canvassing within 400 metres of a polling station, displaying notices/signs/flags within 100 metres without the Returning Officer's permission, interfering with the secrecy of voting, violating publicity rules, announcing development schemes after the Election Programme (s.181), and holding public meetings or processions during the 48 hours ending midnight after the poll (s.182). Penalty (s.183): up to 2 years, fine up to Rs 100,000 or both.",
        "Effect on the election: a candidate's election may be voided if procured by corrupt or illegal practice (s.156) or if the result was materially affected by non-compliance.",
        "Trial: offences are tried by a Sessions Judge (s.190); appeal lies to a Division Bench of the High Court within 30 days."
      ],
      avoid: "Mixing up penalties, or treating 'undue influence' as merely unethical rather than a corrupt practice."
    },
    {
      id: "int-law-09", cat: "law",
      q: "Explain the recount and consolidation process under section 95.",
      approach: [
        "Provisional result (s.92): the Returning Officer announces the provisional consolidated result, excluding postal ballots; postal ballots are counted at consolidation.",
        "Recount (s.95(5)): before consolidation, the RO may recount one or more polling stations on the written request of a contesting candidate or an agent, but only where (a) the margin of victory is less than 5% of total votes polled or 8,000 votes for the National Assembly / 4,000 for a Provincial Assembly, whichever is less, or (b) the number of excluded votes is equal to or exceeds the margin.",
        "A recount under this provision may be conducted only once; excluded ballot papers are examined and votes counted at consolidation; the result of the recount then replaces the earlier count for that station.",
        "Timelines: where a recount has taken place, consolidation is completed within 7 days (National Assembly) or 5 days (Provincial Assembly) after polling day; records are sent to the Commission within 24 hours."
      ],
      avoid: "Saying 'whichever is greater', or that a recount can be demanded as a right without satisfying the threshold."
    },
    {
      id: "int-law-10", cat: "law",
      q: "Distinguish between section 88 (stopping a poll), section 9 (declaring a poll void) and an election petition.",
      approach: [
        "s.88 — on polling day: if the poll at a polling station is stopped for reasons such as disruption, the Presiding Officer stops it and reports; the Commission directs a fresh poll at that polling station unless satisfied that the result was not materially affected.",
        "s.9 — after the poll: the Commission may declare the whole poll void for grave illegalities or violations materially affecting the result, or for an agreement restraining women from voting. It must decide within 60 days of publication of the returned candidate; otherwise the election is final.",
        "Election petition — s.139 onwards: a candidate challenges the returned candidate's election before an Election Tribunal (a High Court judge), alleging corrupt or illegal practices, disqualification, invalid nominations or material non-compliance.",
        "Each has a different forum, timing, grounds and consequence: immediate administrative remedy on polling day; Commission's supervisory power after the count; judicial determination on petition."
      ],
      avoid: "Using the terms interchangeably or saying the Commission can void a poll after 60 days."
    },
    {
      id: "int-law-11", cat: "law",
      q: "What is the composition of the Supreme Judicial Council under Article 209 after the 27th Amendment?",
      approach: [
        "The Council consists of: the Chief Justice of the Federal Constitutional Court; the Chief Justice of the Supreme Court; the next most senior judge of each of those two courts; a judge of the FCC or the Supreme Court jointly nominated by the two Chief Justices for a period of two years; and the two most senior Chief Justices of the High Courts.",
        "Chairperson: the senior among the Chief Justice of the FCC and the Chief Justice of Pakistan, determined by date of appointment as Chief Justice (and, if the same date, by date of appointment as a High Court judge).",
        "Role: inquiries into the capacity, efficiency or misconduct of judges of the superior courts; on its recommendation, the President may remove a judge in the manner provided by the Constitution.",
        "This flows from the recalibration of judicial review under the 27th Amendment and is worth knowing because it connects the old Supreme Court-led Council to the new FCC."
      ],
      avoid: "Saying the Chief Justice of Pakistan is always the chairperson after the 27th Amendment."
    },
    {
      id: "int-law-12", cat: "law",
      q: "How can the Constitution be amended, and what happens if fundamental rights are affected?",
      approach: [
        "Arts 238–239: an amendment Bill may originate in either House of Parliament; it must be passed by not less than two-thirds of the total membership of each House.",
        "If it alters the limits of a Province, it cannot be presented for assent unless passed by the Provincial Assembly of that Province by not less than two-thirds of its total membership (Art 239(4)).",
        "Art 239(5): no court has jurisdiction to call in question any amendment to the Constitution on any ground; Art 239(6): no limitation on Parliament's power to amend.",
        "Fundamental rights (Arts 8–28) are protected against ordinary legislation by Art 8 — inconsistent laws are void to the extent of inconsistency — but not against constitutional amendment, given Art 239(5)–(6).",
        "As an officer, remember that the Constitution changes the rules you administer: the 26th and 27th Amendments show why serving officers must read consolidated texts, not old notes."
      ],
      avoid: "Saying amendment requires a two-thirds majority of members present; it is two-thirds of total membership."
    },

    /* ------------------------------ CURRENT AFFAIRS ------------------------------ */
    {
      id: "int-cur-01", cat: "current",
      q: "How would you describe Pakistan's most significant security and diplomatic challenge in 2025–26?",
      approach: [
        "Start with the 2025 escalation with India: the Pahalgam attack (22 April 2025), Indian strikes in early May, Pakistan's response under Operation Bunyan-un-Marsoos within the Marka-e-Haq doctrine, and the ceasefire of 10 May 2025. Deterrence was restored, but the underlying dispute remains unresolved and the Indus Waters Treaty has been held in abeyance by India since 2025.",
        "Then widen: managing a dangerous neighbourhood while building economic partnerships. The Makkah Joint Defence Agreement of 7 August 2026 with Saudi Arabia and Türkiye (attack on one = attack on all), the 75th anniversary of ties with China in 2026, the 2026–27 SCO and ECO chairmanships, and relations with the US and Iran.",
        "Frame the challenge as one of strategic balance: security is necessary but not sufficient; economic diplomacy, connectivity, trade and investment decide long-term strength.",
        "End with the officer's lens: elections and domestic stability are part of national resilience; the ECP's credibility matters to Pakistan's international standing and investor confidence."
      ],
      avoid: "Jingoistic language, partisan blame about May 2025, or unverified claims about casualties or military operations."
    },
    {
      id: "int-cur-02", cat: "current",
      q: "Pakistan chairs the SCO and ECO in 2026–27. What can it realistically achieve?",
      approach: [
        "Facts: at the Bishkek SCO summit (31 August–1 September 2026) Pakistan assumed the 2026–27 chairmanship; theme 'Turning Vision into Action: Connectivity, Innovation and Shared Prosperity'; the 2027 summit will be held in Islamabad; Lahore is the SCO Tourism and Cultural Capital 2026–27. Pakistan also assumed the 2026–27 ECO chairmanship at the 30th Council of Ministers meeting in Islamabad (16 November 2026), under the theme 'Reviving Regionalism for a Resilient ECO'.",
        "Scope: SCO is a Eurasian security and economic organisation (secretariat in Beijing; Pakistan and India joined in 2017); ECO is a regional body of 10 countries (secretariat in Tehran). Both are platforms, not unions.",
        "Realistic gains: trade and transit through Central Asia and the ECO region; energy and connectivity projects; counter-terrorism and regional security dialogue in the SCO; tourism, culture and business contacts; attracting investment.",
        "Constraints: India's presence in the SCO, Afghanistan's non-participation, security risks, slow regional trade integration and limited implementation capacity. Chairmanship delivers only if it converts themes into projects."
      ],
      avoid: "Claiming the SCO is a military alliance, or inventing summit outcomes or projects not actually agreed."
    },
    {
      id: "int-cur-03", cat: "current",
      q: "India has held the Indus Waters Treaty in abeyance. How should Pakistan respond?",
      approach: [
        "Recall the treaty: Indus Waters Treaty 1960, brokered by the World Bank, survived multiple wars; it allocated three western rivers (Indus, Jhelum, Chenab) largely to Pakistan and three eastern rivers (Ravi, Beas, Sutlej) to India, with permanent commissions, data sharing and dispute-resolution mechanisms (Neutral Expert, Court of Arbitration).",
        "India announced in 2025 that it was holding the treaty in abeyance. Pakistan's response should combine law, diplomacy and preparedness: use the treaty's dispute-resolution mechanisms and international law, present technical evidence, and keep diplomatic channels open.",
        "Build resilience at home: efficient irrigation, storage, groundwater management, drought and flood preparedness. Pakistan cannot afford to respond to a water challenge with neglect of its own water economy.",
        "Avoid panic or war rhetoric. Water is a shared basin issue; Pakistan's strongest position is legal, technical and developmental."
      ],
      avoid: "Saying the treaty is 'dead' or Pakistan should 'walk away'; do not make claims about India's current dam operations you cannot verify."
    },
    {
      id: "int-cur-04", cat: "current",
      q: "COP31 ended without an overarching cover decision. Why does this matter for Pakistan?",
      approach: [
        "Facts: COP31 was held in Antalya, Türkiye (9–20 November 2026, overrunning to 22 November). For the first time since 2009, it ended without an overarching cover decision; it adopted technical decisions and some voluntary pledges.",
        "Context: COP29 (Baku, 2024) agreed the New Collective Quantified Goal of $300 billion a year for developing countries by 2035; the Loss and Damage Fund was launched at COP28 (Dubai, 2023). COP30 was in Belém, Brazil (2025).",
        "Pakistan's stake: repeatedly ranked among the countries most vulnerable to climate change despite tiny emissions; 2010 and 2022 floods; glacial melt; heatwaves; water stress. Adaptation and loss-and-damage finance are existential, not abstract.",
        "What an officer should take: multilateral climate diplomacy is slow and contested; countries must integrate adaptation into domestic planning — flood early-warning, resilient infrastructure, provincial disaster management and climate budgeting — while continuing to press for finance and fair transition."
      ],
      avoid: "Overstating COP31 as 'failure of climate action' or inventing figures about Pakistan's emissions or losses."
    },
    {
      id: "int-cur-05", cat: "current",
      q: "How do the Gaza ceasefire and West Asia developments of 2025–26 affect Pakistan's foreign policy?",
      approach: [
        "Facts: the Gaza ceasefire took effect at noon on 10 October 2025; the Sharm el-Sheikh Peace Summit was held on 13 October 2025 (co-chaired by Egypt and the US; mediators Qatar, Egypt, Türkiye, the US). In September 2025 France, the UK, Canada, Australia, Portugal and others recognised the State of Palestine. In 2026 Pakistan facilitated Iran–US talks; an interim agreement was reported in June 2026.",
        "Pakistan's interests: a principled position on Palestine and self-determination; Gulf economic and security ties (including the Makkah Joint Defence Agreement of August 2026); energy security; safeguarding Pakistani workers in the Gulf; avoiding entanglement in regional conflicts.",
        "The role to recommend: continue quiet diplomacy, support humanitarian access and reconstruction, use OIC platforms, and maintain balanced relations with Iran, the Gulf states and the US.",
        "Do not overclaim influence: describe Pakistan as a facilitator and stakeholder, not a guarantor of Middle East peace."
      ],
      avoid: "Sectarian framing from any side or detailed operational claims about the ceasefire you cannot verify."
    },
    {
      id: "int-cur-06", cat: "current",
      q: "What should be Pakistan's priority in the global race for artificial intelligence?",
      approach: [
        "Facts: in 2026 Pakistan joined the China-proposed World Artificial Intelligence Cooperation Organization; the PAF test-fired the indigenous Taimoor air-launched cruise missile (about 600 km) in January 2026; PTA/SIFC-type institutions are promoting IT exports and digital skills.",
        "Priority is not chip factories; it is capability: digital public infrastructure, reliable connectivity and electricity, data governance, education and skills, and a legal framework for privacy and liability.",
        "Government use: AI in tax, health, agriculture, disaster forecasting and election administration must be human-accountable, explainable, audited and piloted before scaling — the same principle as s.103 of the Elections Act for EVM/biometric pilots.",
        "Human capital and exports: freelancing, IT services, start-ups, diaspora networks; partnerships with China, the Gulf and others should include technology transfer and training, not only procurement."
      ],
      avoid: "Speculating about AI replacing election officers or sharing unverified figures about Pakistan's IT exports."
    },
    {
      id: "int-cur-07", cat: "current",
      q: "2026 marks 75 years of Pakistan–China relations. What next after CPEC's first decade?",
      approach: [
        "Facts: diplomatic relations began in 1951; 2026 marks 75 years. The 7th Foreign Ministers' Strategic Dialogue was held in Beijing in January 2026. CPEC was launched during President Xi Jinping's visit in April 2015, with initial agreements around $46 billion, connecting Kashgar to Gwadar.",
        "Phase I delivered energy and road infrastructure; Phase II focuses on industrial cooperation, agriculture, IT, socio-economic development and mining/minerals.",
        "Opportunities: special economic zones, technology transfer, agricultural productivity, skills, regional connectivity with Central Asia and the Gulf.",
        "Challenges to name honestly: debt and project viability, security of personnel, transparency in procurement, trade imbalance, and host-community benefits. 'All-weather friendship' is strengthened by projects that are financially and socially sustainable."
      ],
      avoid: "Unverified debt figures or presenting CPEC as a cure-all."
    },
    {
      id: "int-cur-08", cat: "current",
      q: "Why are Russia and Central Asia increasingly important for Pakistan?",
      approach: [
        "Facts: during PM Shehbaz Sharif's visit to Moscow (late November–2 December 2026), Pakistan and Russia adopted an economic cooperation programme up to 2030. Pakistan attends the SCO (Pakistan and India joined in 2017); it chairs the SCO in 2026–27 and will host the 2027 summit in Islamabad.",
        "Interests: energy (pipelines, LNG), trade and investment, defence and security dialogue, educational exchanges, and connectivity to Central Asia through Afghanistan and the China–Pakistan corridor.",
        "Constraints: US sanctions regime and Afghanistan's security and trade bottlenecks; Pakistan's historic ties with the US and the Gulf mean it must balance, not choose.",
        "Realistic approach: incremental, transactional cooperation with Russia; regional trade and transit agreements in Central Asia; people-to-people and educational links."
      ],
      avoid: "Saying Pakistan is forming a military alliance with Russia, or ignoring the balancing constraints."
    },
    {
      id: "int-cur-09", cat: "current",
      q: "What does a sustainable IMF stabilisation path require for Pakistan?",
      approach: [
        "Facts to keep general unless you are sure: Pakistan remained in an IMF Extended Fund Facility programme during 2025–26, with reviews tied to fiscal, monetary, energy and structural benchmarks. In 2026 the IMF Executive Board completed combined reviews and Pakistan presented a budget with growth targets. Do not quote exact figures you cannot verify.",
        "The substance: revenue mobilisation by broadening the tax base, not only raising rates; energy-sector viability and tariff reform; targeting subsidies to the poor; exchange-rate flexibility and central-bank independence; reducing losses in state-owned enterprises.",
        "Protecting the vulnerable and growth: health, education and social protection must not become the residual of consolidation; private investment needs predictable regulation and lower energy costs.",
        "An election officer's connection: credible governance and transparent institutions lower the cost of doing business and make reforms sustainable; fiscal discipline is a democratic as well as an economic requirement."
      ],
      avoid: "Giving exact programme amounts or targets that may have changed, or presenting IMF conditionality as an end in itself."
    },
    {
      id: "int-cur-10", cat: "current",
      q: "What is the way forward in Pakistan–India relations after the May 2025 escalation?",
      approach: [
        "Facts: Pahalgam attack (22 April 2025); Indian strikes from 6–7 May 2025; Pakistan's Operation Bunyan-un-Marsoos under the Marka-e-Haq umbrella; ceasefire agreed on 10 May 2025 after US diplomacy. India kept the Indus Waters Treaty in abeyance and trade and diplomatic ties remain suspended.",
        "Pakistan's position should be principled: no terrorism; defence of sovereignty; peaceful settlement of disputes including Jammu and Kashmir in accordance with the UN Charter and UNSC resolutions; strictly honour the ceasefire.",
        "The way forward is incremental: honour the ceasefire, restore diplomatic channels, allow humanitarian and religious travel (such as Kartarpur), and address shared environmental and water data challenges through agreed mechanisms.",
        "Do not pretend normalisation is imminent. Domestic politics on both sides, security incidents and the water dispute make the environment fragile."
      ],
      avoid: "War rhetoric, blaming the entire Indian population, or saying 'talks will solve everything tomorrow'."
    },

    /* ------------------------------ SITUATIONAL ------------------------------ */
    {
      id: "int-sit-01", cat: "situational",
      q: "A crowd tries to force its way into your polling station during polling. What do you do?",
      approach: [
        "Your primary duties are the safety of voters, staff and ballot material, and the integrity of the poll. Immediately report to the Presiding Officer/security in-charge; call the district control room and police/Levies/rangers support as pre-arranged.",
        "Do not hand over ballot papers or allow unauthorised persons inside; preserve the secrecy of the ballot and the security of the ballot box.",
        "If polling is disrupted or cannot continue honestly, the Presiding Officer may stop the poll at the station and report to the Returning Officer; the law provides for a fresh poll at that station unless the result was not materially affected (s.88). Capturing a polling station is a corrupt practice (s.171).",
        "Afterward: record the facts in the polling-station diary, seal and deliver material, and support identification of offenders through CCTV/video and witnesses."
      ],
      avoid: "Entering a physical fight, negotiating with the crowd, or abandoning the station without sealing material and reporting."
    },
    {
      id: "int-sit-02", cat: "situational",
      q: "While supervising a polling station you find a voter stamping ballot papers on behalf of others. How do you handle it?",
      approach: [
        "Stop the person immediately and recover the ballot papers; seal them as tendered/spoiled or set them aside as required, and record the incident.",
        "Inform the Presiding Officer and polling agents of candidates; the person's identity can be established from CNIC and the register; personation is a corrupt practice (s.169) and the Presiding Officer may order the arrest/detention of the person by the police under the law.",
        "Preserve evidence: ballot papers, station record, video if available, statements. Report through the RO to the Commission.",
        "Preventive point: strict entry protocol, verification of original NADRA CNIC (s.84) and the indelible-ink check before handing out a ballot paper."
      ],
      avoid: "Letting the matter go informally, or publicly humiliating a crowd of voters instead of following procedure calmly."
    },
    {
      id: "int-sit-03", cat: "situational",
      q: "A candidate's agent demands a recount on the night of the count. The margin is wide. What do you say?",
      approach: [
        "Explain the law respectfully: at the consolidation stage, a recount of one or more polling stations can be requested in writing by a contesting candidate or an election agent only where (a) the margin is less than 5% of total votes polled or 8,000 (NA) / 4,000 (PA), whichever is less, or (b) the excluded votes equal or exceed the margin; a recount is allowed only once (s.95(5)).",
        "Even without a recount threshold, the RO must examine excluded ballot papers and count postal ballots; allow agents to observe (only one election agent per candidate at consolidation, s.76).",
        "If the agent alleges a specific irregularity, record it in writing and forward it to the Returning Officer/Commission; if the agent is disruptive, have the incident documented and follow the Code of Conduct.",
        "Keep the tone firm, neutral and procedural; the answer is the law, not your preference."
      ],
      avoid: "Refusing to listen, or accepting an unlawful recount to 'keep the peace'."
    },
    {
      id: "int-sit-04", cat: "situational",
      q: "Turnout of women in a polling station is very low — fewer than 10% of the votes polled. What should you do?",
      approach: [
        "Treat it as a red flag: the law expressly provides that where the turnout of women voters is less than 10% of total votes polled, it may be presumed that women were restrained from voting by agreement (s.9). Report the facts accurately to the RO and the Commission; the Commission may act within 60 days.",
        "Check immediate causes with female polling staff: security, access, distance, lack of female staff, separate queue or latrine arrangements, transport, local pressure or threat.",
        "Within your authority as supervisor: ensure female voters are not obstructed, facilitate separate queues and privacy, and get district administration/security support where needed.",
        "Longer term: rely on s.47 data (gender gap in registration >10% in a constituency triggers special measures), voter education (s.12) and gender-disaggregated turnout statements (s.91)."
      ],
      avoid: "Assuming low turnout is simply 'apathy' without checking, or declaring that the poll is void on your own authority."
    },
    {
      id: "int-sit-05", cat: "situational",
      q: "A member of your team is leaking election planning information to a political candidate. What do you do?",
      approach: [
        "Election officials are under the Commission's control, superintendence and discipline until the returned candidate is published, and the Commission is deemed the competent authority (s.55).",
        "Do not confront the person in public or gossip about it. Document what you have observed (dates, documents, witnesses) and report promptly in writing through your controlling officer/RO to the district/Commission hierarchy.",
        "Protect the integrity of election material and information: restrict access to sensitive plans, logs and results data; change dissemination where appropriate.",
        "Be fair: allegations must be verifiable; if the information is sensitive and the risk immediate, escalate at once; thereafter cooperate with any inquiry."
      ],
      avoid: "Ignoring it to avoid conflict, or trying to investigate and punish the person yourself."
    },
    {
      id: "int-sit-06", cat: "situational",
      q: "The Deputy Commissioner (District Returning Officer) asks you to announce a new development scheme at an election meeting. How do you respond?",
      approach: [
        "Recognise the legal bar: after the Election Programme is issued, announcing development schemes is an illegal practice (s.181), punishable under s.183; during the caretaker period, governments must not take major policy decisions (s.230).",
        "Decline politely but clearly, explaining the provision. Do not make the announcement or allow the use of your name or office for it.",
        "If a written direction is involved, note down the instruction and report the matter in writing to the Commission. If it is a casual suggestion, a quiet explanation may be enough.",
        "Your duty is to the Commission and the law; a senior officer's request cannot make an unlawful act lawful."
      ],
      avoid: "Complying 'just this once', or leaking the disagreement to the media before referring it officially."
    },
    {
      id: "int-sit-07", cat: "situational",
      q: "A candidate's supporter offers you an expensive gift after the result. What do you do?",
      approach: [
        "Refuse immediately and clearly; do not accept even a token that could create obligation or the appearance of favour.",
        "Inform the person that election officials are bound by the Code of Conduct and disciplinary rules; record the incident if it appears to be an inducement.",
        "Report the offer to your controlling officer if there is any indication it was intended to influence your duties; this protects you and the Commission's neutrality.",
        "Maintain equal distance from all candidates; your fairness must be visible."
      ],
      avoid: "Accepting 'for the team' or discussing the gift on social media."
    },
    {
      id: "int-sit-08", cat: "situational",
      q: "A viral social-media post claims that ballot boxes were replaced at a polling station you supervise. What do you do?",
      approach: [
        "Do not argue on social media yourself. Report the claim immediately to the Returning Officer/Commission public information channel; only authorised spokespersons should respond.",
        "Verify the facts from the record: ballot papers and seals, polling-station diary, count result form, s.13 snapshot, statement of the Presiding Officer, video/CCTV and polling agents' signatures.",
        "If the allegation is false, issue/request a factual clarification through official channels with verifiable documents; if there is any irregularity, ensure a proper inquiry and no cover-up.",
        "Preserve all evidence; misinformation spreads fastest when officials seem silent or defensive."
      ],
      avoid: "Deleting comments or responding angrily from a personal account, or trying to suppress legitimate scrutiny."
    },
    {
      id: "int-sit-09", cat: "situational",
      q: "Two of your polling officers are loudly arguing over the correct procedure for handling a challenged vote. Voters are waiting. How do you intervene?",
      approach: [
        "Take charge calmly and separate them from the public area. Protect the queue and ensure polling continues at other desks if possible.",
        "Decide by the law and the ECP's training manual, not by seniority or volume. For a challenged voter: deposit of Rs 100 (s.86), tendered ballot procedure where a person's identity is challenged or they claim a vote already cast (s.85).",
        "If the procedure is genuinely unclear, call the Returning Officer/control room and follow the direction given; record it.",
        "After polling, hold a short lessons-learned briefing, and refer any conduct issue through the proper channel. Train staff on the exact procedure before poll day."
      ],
      avoid: "Joining the argument, or making a rule on the spot to end the conversation."
    },
    {
      id: "int-sit-10", cat: "situational",
      q: "Your polling officer does not report for duty on polling morning and another official is sick. What do you do?",
      approach: [
        "Immediate contingency: inform the Returning Officer/DRO; the RO appoints Presiding Officers, Assistant Presiding Officers and Polling Officers (s.53), so replacement or reallocation can be made from the reserve pool/trained staff.",
        "Ensure the station opens at the notified hour and poll hours of at least eight hours are maintained; any extension can only be ordered in exceptional circumstances, recorded in writing, and decided at least three hours before the close (s.70).",
        "Re-deploy trained staff from a nearby station if authorised; document the absence and send a report for disciplinary action under s.55.",
        "Preventive: maintain a reserve list, confirm attendance a day before, and brief staff on their exact roles."
      ],
      avoid: "Running the station alone or using an untrained person without the RO's authority; or arbitrarily closing early."
    },
    {
      id: "int-sit-11", cat: "situational",
      q: "A local notable who is also a distant relative asks for a favour for one candidate. How do you handle it?",
      approach: [
        "Decline the favour plainly and remind him that you are bound by the Code of Conduct and the law; do not accept hospitality or gifts from him during the election period.",
        "If he persists or appears to be seeking influence, disclose the approach to your controlling officer in writing; if the matter concerns a polling station where you are deployed, seek reassignment through the proper channel before polling day.",
        "Follow the same rule for all such requests: no special treatment, no access to information, no favours; preserve equality among candidates.",
        "Record conflicts of interest early; transparency protects you from later accusations."
      ],
      avoid: "Hiding the relationship until after a complaint arises, or handling it in a way that embarrasses the Commission."
    },
    {
      id: "int-sit-12", cat: "situational",
      q: "You are posted to a remote, sensitive district for election duty. What are your first priorities?",
      approach: [
        "Accept the posting as part of the job — an AEC is liable to serve anywhere in Pakistan. Prepare mentally and logistically for field conditions.",
        "Security coordination first: meet district police, Levies/security agencies, and the DRO; map risks per polling station (access, terrain, communication, threat perception); finalise staff deployment and reserve arrangements.",
        "Communication and logistics: connectivity gaps are real (s.13's snapshot is transmitted 'as soon as connectivity is available'); arrange satellite/radio, transport, printing and delivery schedules, and training for Presiding Officers.",
        "Community and participation: engage local elders, teachers and tribal/community leaders for women's participation and peaceful voting; ensure female polling staff and facilities; plan for the weather/terrain.",
        "Document everything and keep the Commission informed early; do not take security decisions alone outside the district security framework."
      ],
      avoid: "Treating a remote posting as a punishment, ignoring women's access, or over-committing on security resources you do not control."
    },

    /* ------------------------------ BEHAVIOURAL / HR ------------------------------ */
    {
      id: "int-beh-01", cat: "behavioural",
      q: "Tell us about yourself.",
      approach: [
        "Do not repeat the CV line by line. Use a 4-part structure of about two minutes: (1) who you are — education and one defining attribute; (2) two experiences that show the competences needed for this post (accuracy, organisation, impartiality, service); (3) why ECP and this role specifically; (4) a brief closing about readiness for field service anywhere in Pakistan.",
        "Give one concrete example of something you organised, verified or resolved — a result, not an adjective.",
        "Mention Balochistan/domicile only as it is relevant to eligibility; connect it to commitment to the whole country.",
        "End calmly and stop. Do not say 'that's all I want to say'; thank the board and wait."
      ],
      avoid: "Starting from childhood, listing every degree, or speaking for more than three minutes."
    },
    {
      id: "int-beh-02", cat: "behavioural",
      q: "Tell us about a time you had to deal with a difficult or angry member of the public.",
      approach: [
        "Pick a real episode from work, university administration, volunteering or teaching. Set the scene in two lines.",
        "Show that you listened first and separated emotion from the actual problem; explain the rule or constraint in plain language.",
        "Describe what you did: verified facts, offered the lawful solution, involved a senior where needed, documented the interaction.",
        "Result: the issue was resolved or properly escalated; learning: never let an angry tone push you into an unlawful shortcut."
      ],
      avoid: "A story where you 'won' by outshouting the person, or blaming the public."
    },
    {
      id: "int-beh-03", cat: "behavioural",
      q: "Give an example of a team you worked in under intense pressure or a tight deadline.",
      approach: [
        "Choose an example with real stakes — an exam, an event, a project launch, emergency relief, a union or society, a family business.",
        "State your role clearly and how you planned: breaking the task down, assigning responsibilities, checking the critical path.",
        "Show how you handled a setback in real time and kept communication going.",
        "Result: delivered on time or managed the compromise; learning: what you now plan for — reserves, briefings and checks."
      ],
      avoid: "Saying 'we worked hard and succeeded' without your specific actions."
    },
    {
      id: "int-beh-04", cat: "behavioural",
      q: "Tell us about a time you took initiative beyond your formal role.",
      approach: [
        "Pick a problem nobody was assigned to solve — a messy record system, an event without a checklist, a missing process that caused repeated errors.",
        "Explain how you identified it, checked it was within your remit, and acted: created a tracker, suggested a fix, coordinated people.",
        "Be modest about credit and honest about constraints — did you get permission where needed?",
        "Result and learning: initiative works best when it improves the system, not when it embarrasses colleagues; in government, propose improvements through the chain of command."
      ],
      avoid: "Stories that sound like self-promotion at someone else's expense."
    },
    {
      id: "int-beh-05", cat: "behavioural",
      q: "Tell us about a mistake you made and what you learned.",
      approach: [
        "Choose a real, consequential but not catastrophic error — a missed deadline, a wrong figure in a report, a misjudged decision.",
        "Own it without blaming circumstances. State the moment you realised it.",
        "Describe the correction: informing who needed to know, fixing the output, preventing recurrence with a checking habit.",
        "Learning: a specific safeguard you now follow. Boards respect self-awareness more than perfection."
      ],
      avoid: "'I'm a perfectionist' disguised as a weakness, or a story where the mistake was really someone else's."
    },
    {
      id: "int-beh-06", cat: "behavioural",
      q: "Describe a time you refused to do something you considered wrong or improper.",
      approach: [
        "Choose a clear integrity episode — refusing to alter a record, to favour a relative, to accept an improper favour, to help in exam malpractice.",
        "Show how you refused respectfully and with reasons, and offered a lawful alternative.",
        "Explain how you managed the relationship and the risk; involved a senior or documented the matter if it escalated.",
        "Result: the outcome and what it taught you about how impartiality requires both courage and tact."
      ],
      avoid: "Unverifiable dramatic claims, or stories that breach a previous employer's confidentiality."
    },
    {
      id: "int-beh-07", cat: "behavioural",
      q: "How do you handle many competing priorities with deadlines?",
      approach: [
        "Give your actual method: list tasks, classify by urgency and importance, estimate time, schedule the hardest work in protected blocks, and review at the end of the day.",
        "Illustrate with one example where you delivered three or more tasks on time; mention what you delegated or deferred and how you communicated delays early.",
        "Mention tools only briefly (checklist, calendar, tracker) and add the public-service dimension: record-keeping and keeping supervisors informed.",
        "Learning: never hide a slipping deadline; an early flag is a plan, a late one is a crisis."
      ],
      avoid: "Saying 'I just work late' — that is effort, not a method."
    },
    {
      id: "int-beh-08", cat: "behavioural",
      q: "Tell us about a time you led people over whom you had no formal authority.",
      approach: [
        "Use a volunteers, university or community example: you convinced classmates, staff from other departments, or volunteers to act without rank.",
        "Show how you built agreement — listening, explaining the purpose, giving people clear roles, and leading by doing.",
        "Handle a point where someone disagreed: how you persuaded or accommodated them.",
        "Result and learning: authority is earned through clarity, fairness and reliability."
      ],
      avoid: "A story where you simply reported the group to a boss to force compliance."
    },
    {
      id: "int-beh-09", cat: "behavioural",
      q: "Your best friend in the team is consistently performing poorly. How would you handle it?",
      approach: [
        "Be fair first: speak to them privately and factually — specific tasks, expectations and evidence, not rumour.",
        "Find the cause: workload, health, skills or motivation; help where reasonable (training, re-planning, mentoring).",
        "Use your own authority properly: in a professional setting, clear expectations and a follow-up date; if the problem continues, refer it through the official performance process rather than covering it up.",
        "Protect the team and the work; loyalty to a friend cannot mean allowing the public work to suffer or asking teammates to carry the load silently."
      ],
      avoid: "Covering up for the friend, or immediately escalating without a private conversation."
    },
    {
      id: "int-beh-10", cat: "behavioural",
      q: "What are your strengths and weaknesses? Where do you see yourself in five years?",
      approach: [
        "Strengths: name two that the job needs (for example, accuracy and record-keeping; calm, neutral communication) and give a one-line proof for each.",
        "Weakness: one real weakness you are working on, plus a concrete correction step. For example: 'I used to take on too much alone; I now map tasks and brief my team early.'",
        "Five years: a professionally skilled election administrator — having served in field and headquarters roles, understanding registration, delimitation and conduct of polls, perhaps specialising in training or legal compliance. Mention readiness for anywhere-in-Pakistan postings.",
        "Keep it modest and specific. Do not announce plans to leave for another service or say 'I want to be CEC'."
      ],
      avoid: "'I have no weaknesses'; 'I want to become an officer and then leave for CSS/PMS'; or inflated ambitions."
    },

    /* ------------------------------ GOVERNANCE & PAKISTAN ------------------------------ */
    {
      id: "int-gov-01", cat: "governance",
      q: "What is the role of the ECP in local government elections?",
      approach: [
        "Constitution: Art 140A requires each province to establish a local government system; Art 219(1)(d) makes it a function of the Election Commission to hold elections to local governments.",
        "Elections Act 2017, ss.219–229: local government elections are conducted by the Commission under the applicable local government law; delimitation committees/authorities, reserved seats, bye-elections and election disputes/offences are adapted to the local level.",
        "Election petitions in local government elections go to a District and Sessions Judge or Additional Sessions Judge (s.140), with first appeal to the High Court (s.155) — different from Assembly elections.",
        "Importance: local governments are the tier closest to citizens — water, sanitation, solid waste, roads, markets. Irregular and deferred local polls weaken service delivery and the democratic habit."
      ],
      avoid: "Saying the Commission itself runs local governments, or confusing local election tribunals with High Court election tribunals."
    },
    {
      id: "int-gov-02", cat: "governance",
      q: "What does good governance mean to you as a public servant?",
      approach: [
        "Define it concretely: rule of law, predictable rules, competent service delivery, merit in appointments, transparency, accountability, and participation of citizens — especially those usually excluded.",
        "For an election official: impartial rather than neutral-in-the-face-of-wrongdoing; transparent in procedure; accessible to every voter and candidate; accountable for mistakes.",
        "Add the citizen test: a poor voter, a woman without a nearby polling station, or a candidate refused a form should be able to see the same rule applied and know why.",
        "Link to the Constitution: Arts 9, 10A, 19A, 25, 25A and 37 (promotion of social justice and provision of basic necessities)."
      ],
      avoid: "A string of slogans ('visionary, proactive leadership') with no concrete meaning or example."
    },
    {
      id: "int-gov-03", cat: "governance",
      q: "How can the ECP improve voter education and citizens' confidence in elections?",
      approach: [
        "Legal hooks: s.12 (training and public awareness), s.47 (publication of disaggregated voter data and special measures), s.91 (gender-disaggregated turnout statements), s.16 (annual report).",
        "Practical steps: clear, plain-language information on registration, polling-station location, required CNIC and polling hours; women-only facilitation where needed; accessible stations for persons with disabilities; contact centre/helpline for complaints; timely publication of results.",
        "Trust measures: polling agents present, count snapshot (s.13), prompt disposal of complaints (s.15, 7 days), visible action against officials who violate the Code of Conduct.",
        "Partnerships: schools, universities, local councils, media and civil society — strictly non-partisan; avoid inventing schemes or budgets."
      ],
      avoid: "Suggesting the ECP tell people whom to vote for, or vague 'social media campaigns' without content."
    },
    {
      id: "int-gov-04", cat: "governance",
      q: "What are the particular election-administration challenges in Balochistan?",
      approach: [
        "Context: Balochistan is the largest province by area (about 347,190 sq km) with the smallest population (2023 census: 241.5 million nationally); sparse, dispersed settlements; long distances; harsh terrain; limited connectivity.",
        "Logistics and training: delivering ballot material to remote polling stations, ensuring trained staff and female polling staff, with connectivity limits (s.13 expects snapshots 'as soon as connectivity is available').",
        "Security: threat perception varies by district; coordination with police, Levies, Frontier Corps and district administration; emergency plans for staff and ballot materials; s.88 fresh polls where a poll is disrupted.",
        "Participation: women's access, youth registration, mobile populations and low literacy; need for voter education (s.12), s.47 measures where the gender gap exceeds 10%, and local community engagement.",
        "The 2026 advertisement: 14 AEC posts are against Balochistan domicile quotas (Open Merit 12, Female 1, Non-Muslim 1), but the post carries liability to serve anywhere in Pakistan."
      ],
      avoid: "Stereotyping Balochistan as only a security problem; or giving statistical claims that are not in the official census figures."
    },
    {
      id: "int-gov-05", cat: "governance",
      q: "What values must an election officer display, and how would you practise them in a divisive political environment?",
      approach: [
        "Rule of law: know and apply the Constitution, Elections Act and Commission's directions; never invent a rule or act beyond authority.",
        "Impartiality: equal treatment of all parties and candidates; no gifts, favours or political commentary; recusal or disclosure where a conflict exists.",
        "Integrity and honesty: accurate records; admit mistakes; resist pressure in writing where required.",
        "Competence and diligence: training, preparation, timely reporting; elections are events where small clerical errors feed large accusations.",
        "Service and empathy: every eligible voter has a right to vote — the elderly, women, persons with disabilities, minorities. Neutrality is not indifference; it is fairness at scale."
      ],
      avoid: "Claiming to be 'apolitical' while sounding partisan; or describing values only as abstractions without applying them to a field situation."
    },
    {
      id: "int-gov-06", cat: "governance",
      q: "What is the role of civil society, media and observers in elections? Where should their limits lie?",
      approach: [
        "Role: voter education, election observation, media scrutiny, reporting irregularities, promoting transparency and participation. The ECP's Code of Conduct under s.233 covers media personnel, observers and security personnel, in consultation with political parties; monitoring teams operate under s.234.",
        "Limits: non-partisanship, no interference with polling or secrecy, no unauthorised access to polling stations, no conduct that disrupts voting; media must distinguish information from advocacy and avoid broadcasting results before the official announcement.",
        "ECP should engage them credibly: accreditation, clear guidelines, briefings and a complaints route; welcome election observation while enforcing conduct rules impartially.",
        "An AEC's job: protect legitimate observers and the press while refusing partisan actors who use the 'observer' label."
      ],
      avoid: "Describing observers as a nuisance or, conversely, saying anyone can enter a polling station."
    },
    {
      id: "int-gov-07", cat: "governance",
      q: "How can the ECP improve transparency and accountability of its own administration?",
      approach: [
        "Publish: annual report within 90 days after the calendar year and lay it before Parliament within 60 days of receipt (s.16); gender-disaggregated data (s.47, s.91); annual asset statements of legislators (s.137); expense returns (s.134); intra-party election certificates and party accounts (ss.199–211).",
        "Procedural transparency: clear timelines under the Election Programme (s.57); results management with snapshots (s.13); written reasons when the Election Programme is altered (s.58); reasons for extension of poll hours (s.70).",
        "Internal accountability: training and discipline of officials (ss.55–56); complaints within 7 days (s.15); independent audit of expenditure (s.11: expenditure charged on the Federal Consolidated Fund) and performance evaluations.",
        "Public interface: accessible helpline, plain-language guides and timely responses; an election officer should never become a gatekeeper of power."
      ],
      avoid: "Promising broad digitalisation or transparency that is not in the law or within an AEC's authority."
    },
    {
      id: "int-gov-08", cat: "governance",
      q: "What is the role of the federal and provincial governments in helping the Election Commission?",
      approach: [
        "Constitution Art 220: all executive authorities in the Federation and Provinces must assist the Commission in the discharge of its functions.",
        "Elections Act: requisition of staff from federal, provincial and local government (the Commission appoints DROs, ROs and polling staff from available officers); s.55 — officials on election duty are under the Commission's discipline until the returned candidate is published.",
        "Security: police, civil armed forces and district administrations plan with the Commission; the caretaker government must assist and not interfere (s.230).",
        "Metaphor to avoid: 'the ECP works alone'. A neutral referee still needs the ground staff, security and logistics that only governments can provide; coordination must never become interference."
      ],
      avoid: "Saying the ECP can do nothing without the government, or that assistance allows the government to instruct election officials."
    }
  ],

  scoreGuide: [
    { band: "4–5", label: "Strong", desc: "Directly answers the question; accurate facts and law; clear structure; calm, reasoned tone." },
    { band: "3", label: "Competent", desc: "Answers the question with mostly accurate knowledge; structure is clear but could be sharper; one or two gaps acceptable." },
    { band: "2", label: "Needs work", desc: "Partially relevant; vague or rambling; facts thin or uncertain; delivered with hesitation." },
    { band: "0–1", label: "Problem area", desc: "Off-topic, factually wrong, defensive or inappropriate; rehearse and retry." }
  ],

  mockSets: [
    {
      id: "set-core", title: "Core ECP board", focus: "Motivation, ECP functions and current responsibilities",
      desc: "The most likely opening and substantive questions for an AEC board.",
      ids: ["int-beh-01", "int-ecp-01", "int-ecp-02", "int-ecp-03", "int-ecp-06", "int-ecp-11", "int-law-02", "int-sit-04"]
    },
    {
      id: "set-law", title: "Law and constitutional change", focus: "27th Amendment, defections, elections and disputes",
      desc: "For testing the post-2025 constitutional framework that most candidates get wrong.",
      ids: ["int-law-01", "int-law-02", "int-law-03", "int-law-04", "int-law-05", "int-law-07", "int-law-09", "int-law-12"]
    },
    {
      id: "set-field", title: "Field officer simulation", focus: "Situational judgement in polling and district work",
      desc: "Eight pressure scenarios to rehearse for composure and correct legal instincts.",
      ids: ["int-sit-01", "int-sit-02", "int-sit-03", "int-sit-04", "int-sit-06", "int-sit-08", "int-sit-10", "int-sit-12"]
    },
    {
      id: "set-current", title: "Current affairs and foreign policy", focus: "2025–26 developments likely to be on the board's mind",
      desc: "Tests facts as of 26 December 2026 and the ability to connect them to Pakistan's interests.",
      ids: ["int-cur-01", "int-cur-02", "int-cur-03", "int-cur-04", "int-cur-06", "int-cur-10", "int-gov-04", "int-gov-06"]
    },
    {
      id: "set-behavioural", title: "Behavioural interview", focus: "Motivation, temperament and evidence from your life",
      desc: "Eight behavioural prompts. Prepare STAR stories before you start.",
      ids: ["int-beh-01", "int-beh-02", "int-beh-03", "int-beh-04", "int-beh-05", "int-beh-06", "int-beh-10", "int-ecp-08"]
    },
    {
      id: "set-governance", title: "Governance and ethics", focus: "Values, local government, transparency and the civil service",
      desc: "For the board member who wants to know what kind of officer you will be.",
      ids: ["int-gov-01", "int-gov-02", "int-gov-03", "int-gov-04", "int-gov-05", "int-gov-07", "int-ecp-05", "int-ecp-09"]
    }
  ]
};
