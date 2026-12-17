# Tools for all exams: changelog, roadmap and check-later notes

This part does not edit docs/CHANGELOG.md or docs/06-roadmap.md. Copy the lines below into them when the branch is merged.

## Changelog
- Marks calculator now covers every exam pack with a confirmed pattern (30 exams): pick the exam, type right and wrong answers per section, and see marks by section and in total with each section's own negative marking. Qualifying-only sections (SSC MTS session 1, LIC AAO language test) are scored but not added to the total. Pass marks come from the notice paragraph; past cut-offs come only from official result PDFs. Exams without an official cut-off say so and link the official site.
- New cut-off history pages: /in/<lang>/cut-off/ and one page per exam for SSC GD 2026 (SSF men, all-India, normalised), RRB NTPC CEN 05/2024 Graduate CBT-1 (RRB Bhopal list) and CTET (pass mark 90 of 150). Each table names its official PDF, date and paragraph.
- New normalisation explainer (/in/<lang>/normalisation/): the RRB percentile method from the notice of 04.11.2024 with its point numbers, the SSC formula from notice 1-1/2018-P&P-I of 07.02.2019, a worked example marked as made up, and a calculator that shows each step and predicts nothing.
- Eligibility checker: 27 notice cycles across 21 exams (was 3), now including SSC CGL, Steno, MTS, Delhi Police, IBPS Clerk/PO/RRB, RBI Grade A/B/Assistant, SBI Clerk/PO, LIC AAO, UPSC CSE, CAPF AC and UP Police Constable/SI. Each result shows the notice and its year. A relaxation the site has not read from the notice gives "check the notice", never a wrong "no".
- Exam dates: 20 exams (was 3) with official dates, "Add to calendar" (.ics made in the browser) for each upcoming date, and every other exam listed with its official site and "No official dates on our site yet".
- New physical standards checker (/in/<lang>/physical-standards/) for 14 notices: UP Police Constable and SI, Bihar Police (two), RPF Constable and SI, Delhi Police, Haryana Police, WB Police, CAPF AC, Agniveervayu, Navy Agniveer, ICG Navik and RRB Group D (PET text only).
- Breadcrumbs (visible and BreadcrumbList JSON-LD) on the marks, dates, eligibility and all new pages. Exam guides link to their cut-off page and physical standards where they exist.
- The English and Hindi word files are now separate script files (keeps the main script under 500 KB).

## Roadmap lines
- [x] Marks calculator for every exam with a confirmed pattern, section-wise negative marking (replaces "Marks calculator for Group D, NTPC, SSC GD")
- [x] Cut-off history pages from official result PDFs (SSC GD, RRB NTPC, CTET)
- [x] Normalisation explainer for SSC and RRB with a method calculator
- [x] Eligibility checker for 21 exams with notice year
- [x] Exam dates for 20 exams with Add to calendar
- [x] Physical standards checker for police, RPF, CAPF and Agniveer
- [ ] Cut-offs for SSC CGL, RRB Group D and UP Police Constable (see check later)
- [ ] Load only the page's own language file

## Check later
- SSC CGL past cut-offs: no official result PDF with category cut-offs could be read (ssc.gov.in times out from our servers).
- RRB Group D past cut-offs: no official result PDF with category cut-offs could be opened on the RRB regional sites tried.
- UP Police Constable past cut-offs: no official result notice with cut-offs could be read on uppbpb.gov.in.
- RRB normalisation notice of 09.02.2026 (rrbchennai, rrbbilaspur, rrbkolkata copies all timed out). The page follows the 04.11.2024 notice and says a newer one exists.
- SSC normalisation procedure for exams from June 2025 (ssc.gov.in only, timed out). The page shows the 2019 formula and says a newer procedure exists.
- SSC CPO and SSC MTS Havaldar physical standards: only SATHEE copies were readable, so they are left out of the standards checker.
- Bihar Police SI physical standards: notice not readable.
- Bihar exams eligibility: the BC/EBC relaxation categories do not fit the checker's category list yet.
- Eligibility for RRB JE (engineering qualification list), RPF Constable/SI, WB Police, DSSSB and Haryana Police: the notices read so far give no birth-date range, so no cycle was added.
- RRB NTPC marking (sections and negative mark) is still from SATHEE and shown as "not confirmed"; SSC CPO marking is from SATHEE and shown as such.
- Not checked in a real browser: page widths (320px and up), tap sizes and focus were checked only by reading the CSS and with jsdom tests, not on a phone or desktop browser.
