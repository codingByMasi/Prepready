# Changelog

## 0.2.0 (not released)
- Question bank grown to 26 sets and 391 questions: maths (11 sets), reasoning (9), general science (3: physics, chemistry, biology) and general awareness (3: polity, geography, modern history). 281 answers are recomputed by the test; 110 are checked by hand against NCERT chapters and official pages named in each question's checkNote.
- Daily quiz at /<country>/<lang>/daily-quiz/: 10 questions a day (3 maths, 3 reasoning, 2 science, 2 awareness), the same for everyone on the same date, days-in-a-row count, share button (phone share sheet, or copy).
- Marks calculator at /<country>/<lang>/marks-calculator/: raw marks after negative marking for each exam, marking table and worked examples.
- Two full mock tests per exam at /<country>/<lang>/<exam>/mock-test-1/ and -2/: timer that submits by itself, section tabs, question palette, mark to look again, result by section and full solutions. Questions come from the practice sets.
- Typing test at /<country>/<lang>/typing-test/: English and Hindi passages written for the site, 1 to 10 minutes, speed counted the RRB way, check against the RRB NTPC bar.
- SEO text now mentions science and GK, not only maths and reasoning.

## 0.1.0 (not released)
- Foundation: build guide, screen sketches, site shell in Hindi and English, three Indian exam guides, practice engine, first checked practice sets.
- Six practice sets, 90 questions: percentage, profit and loss, simple interest, average, number series, coding-decoding. 88 checked by a test that works each answer out again; 2 checked by hand.
- Page test: every page is rendered and woken up in a fake browser (jsdom) with no errors; a practice set is answered end to end.
