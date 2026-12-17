# Changelog

## 0.4.0 (not released)
- Age and eligibility checker at /<country>/<lang>/eligibility/, linked from the home page, each exam guide and the exam dates page. Enter date of birth, category, ex-serviceman service, PwBD and qualification; see yes, no or "depends", the age on the cut-off date, the upper age limit after relaxation, the allowed birth dates and the notice paragraph. Rules for RRB Group D CEN 09/2025 and SSC GD 2026 are read from the official notices; RRB NTPC CEN 07/2025 is shown as not confirmed because its main notice could not be opened on an official RRB site.
- Exam dates: RRB Group D CEN 09/2025 form dates (31.01.2026 to 09.03.2026, Corrigendum 4) and RRB NTPC CEN 07/2025 form dates (28.10.2025 to 04.12.2025, Corrigendum 1) are now confirmed.
- Exam dates and notices page at /<country>/<lang>/exam-dates/, linked from the home page and each exam guide. One row per stage (notice, form, CBT, admit card, answer key, result) for the current and last cycle of RRB Group D, RRB NTPC and SSC GD. Every row links to the official notice it came from, with the date it was last checked.
- A row shows a date only when an official notice on ssc.gov.in or an RRB site confirms it. Otherwise it says the date is not confirmed and links to the official site. Data lives in src/content/dates/in.json; a test rejects links outside official hosts.

## 0.3.0 (not released)
- SSC GD language section: three English sets (grammar, error spotting, vocabulary) and three Hindi sets (पर्यायवाची, विलोम, लिंग और वचन). The SSC GD mock now asks the visitor to pick English or Hindi for this section, as in the real exam.
- Typing test: built-in Remington GAIL and Inscript Hindi layouts, so a computer keyboard set to English types Hindi. Key data from the MIT-licensed Keyman keyboards (licence in public/licences.txt).
- A second practice set for every one of the 26 topics (10 questions each, 260 new questions). Maths and reasoning answers are recomputed by the test; science and GK answers are hand-checked against other NCERT chapters, quoted in each question.
- Bank now 58 sets and 745 questions: 470 recomputed by the test, 275 checked by hand.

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
