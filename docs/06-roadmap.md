# 06 Roadmap (tick when merged)

## Step 1: foundation (this PR)
- [x] Build guide (CLAUDE.md, docs) and screen sketches
- [x] Site shell: world home, India home in Hindi and English, exam guides, practice list, About, How we check, Privacy, Contact, 404
- [x] Exam packs: RRB Group D, RRB NTPC (CBT 1), SSC GD, with source and date
- [x] Practice engine: tap an answer, see right or wrong and the solution, running score, result card, progress saved on the phone
- [x] First checked practice sets (maths and reasoning)
- [x] Prerendered pages, hreflang, sitemap, security headers

## Step 2: question bank
- [x] 20 sets / 300 checked maths and reasoning questions (26 sets, 391 questions)
- [x] A second set for each of the 26 topics (58 sets, 745 questions in all)
- [x] A third, harder set for 13 maths and reasoning topics, every answer recomputed by the test (79 sets, 955 questions in all)
- [x] General science and general awareness sets (hand-checked, with NCERT chapter or official page as source)

## Step 3 to 8 (from the plan)
- [x] Daily 10-question quiz with a shareable score card
- [x] Marks calculator for every exam with a confirmed pattern, section-wise negative marking (was Group D, NTPC, SSC GD)
- [x] Two full mocks per exam with timer and negative marking (SSC GD mock asks the visitor to pick English or Hindi for the language section)
- [x] Typing test, English and Hindi (Hindi uses the device's own keyboard)
- [x] Built-in Hindi Inscript and Remington GAIL key layouts for the typing test
- [x] Typing test RRB exam mode (1 minute warm-up, break, 10 minute test), scoring checked against the CEN 05/2024 and CEN 06/2024 typing notices, 10 passages per language
- [x] English and Hindi language sets, so the SSC GD mock can include its language section
- [x] Exam dates and notices page (official notices only, Hindi and English)
- [x] Age and eligibility checker (official notices only, Hindi and English)
- [x] SSC GD height, chest, race and BMI checker (official notice and corrigendum only, Hindi and English)
- [x] Answer key marks calculator: a tab per exam, not attempted count, accuracy, official qualifying marks and last cut-off (NTPC marking and RRB cut-offs not confirmed yet)
- [x] General science topic notes with practice: 6 topics (motion and force, light, electricity, acids bases and salts, human body systems, environment), notes, key facts and 10 hand-checked questions each, Hindi and English
- [x] Maths and reasoning topic notes: 8 topics (percentage, ratio and proportion, simple and compound interest, time and work, speed and distance, simplification (BODMAS), number series, direction sense), notes, formula box and 3 worked examples each, checked by a test, linked both ways with the practice sets, Hindi and English
- [x] General awareness notes: 8 topics (Indian Constitution, history milestones, geography, economy basics, Indian Railways, sports and awards, national symbols and days, science and technology in India), notes, quick facts and 15 hand-checked practice questions each, linked both ways with the polity, history and geography sets, Hindi and English
- [x] Computer basics for RRB NTPC: notes page with a 15-question quiz, plus practice set 1 (15 questions), Hindi and English, linked from the NTPC guide (the official NTPC notice could not be opened, so the syllabus line is not confirmed)
- [x] English and Hindi language notes for SSC GD: 12 topics (6 English, 6 Hindi), notes, quick facts and 15 hand-checked practice questions each, linked both ways with the language sets and the SSC GD guide, Hindi and English
- [x] My mistakes page: wrong answers from practice sets, quizzes, the daily quiz and mock tests, with the right answer, the solution, a remove button and a 20-question retry quiz; ids saved on the phone only, page kept out of search (noindex), Hindi and English
- [x] Site search in English, Hindi and Hinglish: guides, mocks, sets, notes and tools, index built from the page list, search page kept out of search engines (noindex)
- [x] SEO audit script and check:deploy SEO gate
- [x] Search-intent titles and descriptions on every page, English and Hindi
- [x] Breadcrumbs with BreadcrumbList on every page below home, from one shared system
- [x] Exam guide FAQ with FAQPage data
- [x] Related and "Useful for" links on guides, mocks, sets and notes
- [x] Sitemap dates from content
- [ ] Search launch: Search Console, Bing, links from pdfshortener.com
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster after launch (owner)
- [x] Re-check 10% of answers by hand (118 of 1,185, all correct; docs/07-answer-recheck.md)
- [ ] Review on real phones, then AdSense

## From week 9
- [x] Second set for the six English and Hindi language topics (SSC GD part D): 64 sets, 805 questions in all
- [x] UP Police Constable: exam guide from the UPPRPB notices (per-subject counts and negative marking not confirmed, so no mock or marks calculator yet), two UP GK sets, matching maths, reasoning and Hindi sets linked
- [ ] UP Police Constable mock test and tools, once the full pattern is read in an official notice
- [x] Third mock test for each exam with a confirmed pattern
- [x] India central exams: 33 guides (SSC, railway, banking, defence, UPSC, teaching), from official notices or SATHEE
- [x] First state exams: Bihar, Rajasthan, Haryana, Delhi, Maharashtra, West Bengal (8 guides) and 4 state GK sets
- [x] Central guides refreshed from official 2026 notices (SSC CGL, GD, MTS, JE, Stenographer, IBPS Clerk and RRBs, RBI Grade B and Assistant, SBI PO and Clerk, UPSC question counts, KVS, NVS, CTET) and new IBPS PO and RBI Grade A guides
- [x] Per-section marks in the pattern table and mock scoring; IBPS PO, IBPS RRB Officer Scale I and Bihar Police Special Branch Constable mocks (15 exams with mocks)
- [x] More state exams: UP Police SI, UPPSC PCS Prelims, BSSC Inter Level, BPSC 72nd CCE Prelims, Bihar Police Special Branch Constable (54 exam guides in all)
- [ ] More states (UPSSSC, MPPSC, MP Police, Rajasthan Police and RSSB, MPSC, Gujarat, WBCS, Punjab, Uttarakhand, Jharkhand, Chhattisgarh, Himachal) once their official notices can be read; see docs/08-check-later.md
- [x] State TETs: HTET and MAHA TET guides
- [ ] State TETs (UPTET, REET, MP TET, Bihar STET), once readable notices exist
- [x] CTET Child Development and Pedagogy: 8 notes pages in English and Hindi (quick facts and 15 hand-checked questions each) and 2 practice sets of 30, linked from the CTET and KVS guides (180 questions)
- [x] States, round 2 (guides only): Tamil Nadu (TNPSC Group 4), Telangana (TGPSC Group-II), Kerala (Kerala PSC LDC), West Bengal (Kolkata Police Constable), Defence (Army Agniveer CEE)
- [ ] Confirm the patterns of the five round 2 guides once negative marking and per-section marks are read in an official source; then add mocks where a bank fits
- [ ] Still not readable from our build machine: RSSB CET and Patwari, Rajasthan Police Constable, REET, MP Police Constable, MPPSC Prelims, MP TET, GPSC Class 1-2, Gujarat Police LRD, GSSSB, WBPSC Clerkship, WBCS, Karnataka KPSC and KEA, APPSC Group 2, OSSC CGL, JSSC CGL, Punjab Police Constable, Assam ADRE, AFCAT, Navy, Coast Guard
- [x] Cut-off history pages from official result PDFs (SSC GD, RRB NTPC, CTET)
- [ ] Cut-offs for SSC CGL, RRB Group D and UP Police Constable (see docs/08-check-later.md)
- [x] RRB Group D topic weightage page as a topic map from CEN 09/2025 para 14.1 (English and Hindi)
- [ ] Questions per topic on the RRB Group D topic weightage page, counted from official RRB question papers (see docs/08-check-later.md)
- [ ] Notes or practice for the Group D topics shown as "Coming soon" (decimals, fractions, algebra, geometry and trigonometry, square root, pipes and cistern, relationships, syllogism, jumbling, Venn diagram, data interpretation, conclusions, similarities, analytical reasoning, statement and assumptions)
- [x] Study plan pages (30, 60 or 90 days; 2, 4 or 6 hours) for RRB Group D, RRB NTPC and SSC GD, English and Hindi
- [ ] Study plans for more exams once each has enough practice sets and confirmed section counts
- [x] RRB NTPC CBT 2 (graduate posts): pattern guide with a CBT 1 comparison from CEN 05/2024 para 13.1 and 13.2.1, 7 practice sets (120 questions) by section and a full timed mock 1 with the official counts and marking, English and Hindi
- [ ] RRB NTPC CBT 2 mocks 2 and 3, once there are at least twice as many CBT 2 questions per section (mock 1 uses all 120 today)
- [ ] RRB NTPC CBT 2 for undergraduate (12th level) posts, once its notice (CEN 06/2024 or a later UG notice) can be read
- [x] Normalisation explainer for SSC and RRB with a method calculator
- [x] Eligibility checker for 21 exams with notice year
- [x] Exam dates for 20 exams with Add to calendar
- [x] Physical standards checker for police, RPF, CAPF and Agniveer
- [ ] Load only the page's own language file
- [x] Offline and installable: manifest, icons, service worker with versioned caches, offline page in both languages, "Save for offline" on practice and mock pages
- [x] Saved questions: Save button after answering, Saved questions page per language (noindex) with remove, practise again and clear
- [x] Revision days on My mistakes (1, 3, 7 days), "Due for revision today" on the home and My mistakes pages, clear button
- [x] Exam screen practice mode on mock tests (palette with five states, section tabs, Save & Next, Mark for review & Next, Clear response, summary)
- [x] Section-by-section timing for IBPS PO, IBPS Clerk, SBI PO and SBI Clerk prelims mocks
- [ ] Section pass marks in bank mocks (waiting for numbers from an official source)
- [x] Current affairs from PIB press releases: hub, month pages, monthly quizzes and a daily 10-question quiz, English and Hindi (53 items, 105 questions, 19 Nov to 17 Dec 2026)
- [ ] Current affairs: add each day's PIB releases (checklist in docs/10-current-affairs.md), ideally by the daily routine
- [ ] Practice banks for computer, engineering, subject pedagogy (maths, EVS, languages) and state languages, so confirmed exams without mocks can get them
- [ ] New checked sets daily
- [ ] Later (not now, by the owner's choice): worldwide, starting with the US citizenship civics test
