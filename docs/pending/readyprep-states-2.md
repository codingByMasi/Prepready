# Pending notes: branch claude/readyprep-states-2 (states, round 2)

To be copied into docs/CHANGELOG.md and docs/06-roadmap.md when this branch is merged.

## Changelog
- Added five exam guides from official notices, all guide only (pattern not confirmed, no mock tests):
  - TNPSC Group 4 (Tamil Nadu, Notification 11/2026): 200 questions, 300 marks, 3 hours; Part A Tamil test (100), Part B General Studies (75), Part C Aptitude and Mental Ability (25); vacancies, dates, age rise of 30.10.2026, syllabus with question counts per unit. Negative marking not stated.
  - TGPSC Group-II (Telangana, Notification 28/2022): four papers of 150 questions and 150 marks each, 2½ hours each; practice guide for Paper I; minimum marks by category, posts, pay and Paper I syllabus. Negative marking not stated.
  - Kerala PSC LDC (Cat. 503/2023 and 504/2023 syllabus): 100 marks split by part (GK 50, current affairs 20, arithmetic and mental ability 10, English 10, regional language 10); 1/3 mark loss per wrong answer from Kerala PSC's general OMR instructions.
  - Kolkata Police Constable (WB Police Recruitment Board notices 2024/11, 2024/17, 2025/23): vacancies, age, education, Bengali rule, one-hour preliminary test schedule.
  - Army Agniveer CEE (2027 intake notice from ARO Secunderabad, published on telangana.gov.in): online CEE of 50 or 100 questions by category, marking, 13 languages, age, Phase II physical test marks, dates and fee.
- State language parts (Tamil, Malayalam/Kannada/Tamil) have no question bank and say so.
- docs/08-check-later.md: added the sites tried again on 18 Dec 2026 and the open items of the five new guides.

## Roadmap lines
- Tick: Tamil Nadu (TNPSC Group 4, guide), Telangana (TGPSC Group-II, guide), Kerala (Kerala PSC LDC, guide), West Bengal (Kolkata Police Constable, guide), Defence (Army Agniveer CEE, guide).
- Keep open (official sources not readable from our build machine): RSSB CET and Patwari, Rajasthan Police Constable, REET, MP Police Constable, MPPSC Prelims, MP TET, GPSC Class 1-2, Gujarat Police LRD, GSSSB, WBPSC Clerkship, WBCS, Karnataka KPSC and KEA, APPSC Group 2, OSSC CGL, JSSC CGL, Punjab Police Constable, Assam ADRE, AFCAT, Navy, Coast Guard.
- Add: confirm the patterns of the five new guides once negative marking and per-section marks are read in an official source; then add mocks where a bank fits.

## Check-later items
See "States, round 2 (18 Dec 2026)" and the "Tried again on 18 Dec 2026" line in docs/08-check-later.md.

## Note for the merge
- The Kolkata Police guide file is named wbKolkataPoliceConstable.js (exam id and address stay kolkata-police-constable). Exams load in file-name order, and src/features/search/matchSearch.test.js expects the UP Police Constable guide in the top 6 results for "police sipahi", where all constable guides score the same. A file name before "up..." pushed UP to 7th. Any later police constable guide with a file name before "up..." will hit the same test; a lasting fix is to make that test look at more results or break ties another way.
