/* Curated practice — Repeat-pattern set (REP) — 9 questions.
   Source: repeat-from-past-papers/repeat-common-mcqs.json (16 rows).
   Excluded 7 source rows: rep-gk-001, rep-con-002, rep-con-003, rep-con-004,
   rep-con-005, rep-isl-002 (duplicates of existing core questions) and rep-ea-002
   (duplicates High-Probability ea-106).
   These are third-party repeat-pattern practice drills, NOT official ECP past papers,
   leaked, recalled or actual exam questions. Loaded before high-yield.js. */
(function () {
  var Q = window.AEC_QUESTIONS = window.AEC_QUESTIONS || [];
  var list = [
    ["rep-con-001","constitution","Election Commission",1,"recall","Who appoints the Chief Election Commissioner of Pakistan?",["Prime Minister alone","President under the constitutional appointment procedure (Article 213)","Chief Justice of Pakistan","National Assembly by simple majority"],1,"Under Article 213, the President appoints the CEC and members in accordance with the constitutional procedure involving consultation/committee mechanism. This is a very frequently repeated question.","Constitution, Art 213"],
    ["rep-ea-001","elections-act","Election Commission",1,"recall","The Elections Act, 2017 was enacted to consolidate and unify laws relating to the conduct of elections and matters connected therewith. Which body administers it?",["Supreme Court","Election Commission of Pakistan","Ministry of Law","Senate of Pakistan"],1,"The ECP administers election laws including the Elections Act, 2017.","Elections Act, 2017 (preamble/scheme)"],
    ["rep-pa-001","pakistan-affairs","Freedom Movement",1,"recall","The Pakistan Resolution was passed on:",["14 August 1947","23 March 1940","3 June 1947","12 March 1949"],1,"The Lahore (Pakistan) Resolution was passed on 23 March 1940.","Pakistan Affairs"],
    ["rep-pa-002","pakistan-affairs","Freedom Movement",1,"recall","Who gave the idea of a separate Muslim state in his 1930 Allahabad Address?",["Quaid-e-Azam","Allama Muhammad Iqbal","Sir Syed Ahmed Khan","Liaquat Ali Khan"],1,"Allama Iqbal, in his 1930 Allahabad Address, proposed a separate Muslim state in north-western India.","Pakistan Affairs: Allahabad Address 1930"],
    ["rep-pa-003","pakistan-affairs","Freedom Movement",1,"recall","The Simla Deputation met the Viceroy in:",["1905","1906","1907","1909"],1,"The Simla Deputation met Lord Minto on 1 October 1906.","Pakistan Affairs: Simla Deputation 1906"],
    ["rep-isl-001","islamiat","Pillars",1,"recall","How many Farz (obligatory acts) are there in Hajj?",["2","3","4","5"],1,"The three Faraiz of Hajj are Ihram, Wuquf-e-Arafat, and Tawaf-e-Ziyarat (as taught in common exam syllabus).","Islamiat: Hajj"],
    ["rep-gk-002","general-knowledge","World",1,"recall","The currency of China is:",["Yen","Won","Yuan/Renminbi","Dollar"],2,"China's currency is Yuan (Renminbi).","GK: Currencies"],
    ["rep-eng-001","english","Prepositions",1,"recall","He is afraid ___ dogs.",["from","of","by","with"],1,"The correct preposition is 'afraid of'.","English: Prepositions"],
    ["rep-iq-001","iq","Series",1,"practice","Complete the series: 2, 4, 8, 16, ___",["24","30","32","64"],2,"Each term is multiplied by 2. Next is 16×2 = 32.","IQ: Number series"]
  ];
  list.forEach(function (x) {
    Q.push({ id: x[0], subject: x[1], topic: x[2], difficulty: x[3], type: x[4], q: x[5], o: x[6], a: x[7], e: x[8], ref: x[9], curated: true, curatedSet: "rep" });
  });
})();
