# 03 Content rules

Wrong answers destroy trust, and copied or thin pages fail AdSense. These rules are not optional.

## Where questions come from
- Write original questions in the style and level of the exam. Never copy past papers, coaching books, apps or other sites.
- Past papers: link to the official answer keys and response sheets on the RRB and SSC sites; do not republish them.
- AI may help draft, but nothing goes live until the checks below pass.

## Set file format (`src/content/sets/<country>/<slug>.json`)
```
{
  "slug": "percentage-set-1",
  "subject": "maths" | "reasoning" | "science" | "awareness" | "english" | "hindi",
  "topic": "percentage",
  "exams": ["rrb-group-d", "rrb-ntpc", "ssc-gd"],
  "level": "easy" | "medium" | "hard",
  "stage": "cbt-2",   optional: only for a later stage (RRB NTPC CBT 2); such a set is used by that stage's pages and mock only
  "title":  { "en": "...", "hi": "..." },
  "topicName": { "en": "percentage", "hi": "प्रतिशत" },   used in the page description
  "intro":  { "en": ["paragraph", ...], "hi": [...] },   short topic explanation with the key formula
  "lastChecked": "YYYY-MM-DD",
  "questions": [
    {
      "id": "pct1-01",
      "q":       { "en": "...", "hi": "..." },
      "options": { "en": ["a","b","c","d"], "hi": ["a","b","c","d"] },
      "answer": 0-3,
      "explain": { "en": "...", "hi": "..." },
      "check": "JS expression"   or   "checkedBy": "hand", "checkNote": "..."
    }
  ]
}
```

## The check
`check` is a small expression that works out the answer from scratch, for example `"1250 * 12 / 100"`.
- If it gives a number, the number in the correct English option must equal it (units such as ₹, km, % are ignored).
- If it gives text (letters, a code word, a ratio like `"3:4"`), the correct English option must equal it, ignoring spaces and case.
- No other option may equal the check value (so there are never two right answers).
- For letter questions the check may use four helpers: `shift('CAT', 1)` gives `DBU` (wraps Z to A), `rev('ROAD')` gives `DAOR`, `pos('C')` gives 3, `opp('CAR')` gives `XZI` (A↔Z, B↔Y).
- A question whose answer is a phrase (for example "Loss of 1%") can use `"checkedBy": "hand"` with a `checkNote` saying how it was checked. Use it for maths and reasoning only when a phrase answer cannot be computed. General science and general awareness questions are all hand-checked, and each checkNote names the NCERT chapter or official page used (for example the Constitution text on legislative.gov.in or an Election Commission page).
- English and Hindi language questions (SSC GD only) are hand-checked; each checkNote says why the answer is the only right one (grammar rule, word meaning, gender or number of the Hindi word).
- Second sets (`<topic>-set-2`) go over the same topic with new questions; science and GK second sets use other NCERT chapters than set 1, quoted in each checkNote with the date read.
- The test also checks that the numbers in the Hindi question and options match the English ones, so a wrong number in one language is caught.
The test in `src/content/sets.test.js` runs every check on every `npm test`.

## Writing well
- 10 to 20 questions per set, easy to hard. Child Development and Pedagogy sets are the one exception: 30 questions, one full CTET section (docs/09-decisions.md).
- Hindi is written, not machine-translated: simple everyday Hindi, standard exam words (प्रतिशत, साधारण ब्याज, औसत).
- Numbers stay the same in both languages; options in the same order.
- Each explanation shows the working in short steps, ending with the answer.
- Options should be believable mistakes (forgetting to divide by 100, adding instead of subtracting), not silly ones.

## Exam patterns
Each exam pack names its source and `lastChecked` date, and the guide page shows both. Re-check when a new notice comes out.
- A number that could not be read in an official notice is `null` (a section's `questions`, or `negative.value`) and the page says "Not confirmed". Such a pack sets `patternConfirmed: false`, `totalQuestions` and `totalMarks`; it gets no mock test and no marks calculator entry until the full pattern is confirmed.
- `facts` (label, value, paragraph, link) lists eligibility and selection facts read in official notices; `notConfirmed` lists what could not be read. Both show on the guide.
- `cycleNow` (optional; label, value, ref, url, like `facts`) says where the latest cycle stands, each line from one official notice (official host only, same numbers in both languages). `nextSteps` (optional; `path` after `/<country>/<lang>/`, `label`) links students to the next page on this site; a fake-browser test checks the page exists. Both show under "Where the latest cycle stands" near the top of the guide. Update them, and `lastChecked`, when a stage passes.
- A set about one state (for example UP GK) has `"region": "up"`; it lists only that state's exams and stays out of the daily quiz. Mocks only use sets that list the exam.

## Exam dates
- Data: `src/content/dates/in.json`, one row per stage, each with its source link and a top-level `lastChecked` date.
- Sources: only notices and PDFs on the official hosts accepted by `src/content/officialSource.js` (https on *.gov.in or *.nic.in, plus the named exam-body hosts listed there, such as ibps.in, rbi.org.in, sbi.co.in and licindia.in). Coaching and news sites are leads only, never a source. The test rejects any other host.
- A row may carry `events` (start, optional end, a title in both languages) for "Add to calendar". Only confirmed rows may have events, and each date must appear in the row's own text. The page offers only dates on or after `lastChecked`; the .ics file is made in the browser.
- Exams in the packs but not in this file are listed at the end of the page with their official site and the words "No official dates on our site yet".
- Status: `confirmed` only when the official notice was opened and shows the date. `notAnnounced` when the official site says nothing yet. `unconfirmed` when a notice may exist but could not be read; the page then says so and links to the official site.
- Hindi values must carry the same numbers as English ones (checked by the test).

## Eligibility rules
- Data: `src/content/eligibility/<country>.json`, one entry per exam cycle with the notice number, link and check date.
- Only official notice PDFs on the official hosts accepted by `src/content/officialSource.js` (https on *.gov.in or *.nic.in, plus the named exam-body hosts listed there, such as ibps.in, rbi.org.in, sbi.co.in and licindia.in). A cycle whose notice cannot be opened there is `unconfirmed` and carries no age limits, relaxations or qualifications. Each cycle names its notice year (`notice.year`).
- Add a cycle only when the notice prints the birth date range. A category missing from `relax`, or `esm`/`pwbd` set to `null`, means we have not read that relaxation; the checker then says "check the notice" instead of "no". `relax.UR` is always 0.
- `dobFrom` and `dobTo` are copied from the notice; the test checks they match the age limits and the age date.
- `combine` is `max` when the notice says only the biggest relaxation applies, `unclear` when the notice is silent; then the checker says "depends" instead of guessing.
- Edge tests in `src/features/eligibility/checkEligibility.test.js` cover the cut-off day, one day either side and every category relaxation.

## Physical standards (SSC GD)
- Data lives in src/content/physical/in.json: one entry per group in the notice, with the paragraph for each height and chest limit, the race for the Ladakh region and everywhere else, and the BMI rule.
- Every number comes from the SSC GD notice PDF on ssc.gov.in or a corrigendum on ssc.gov.in. Coaching and news sites are only leads to find the official file.
- At or above a limit meets it. The notice has no rounding rule, so we compare the number as typed (to 0.1 cm). BMI is rounded to 0.01; the corrigendum rejects below 18 and above 25, so 18 and 25 count as in range.
- When a corrigendum changes a limit, update the file, the date checked, and the second copy of the numbers in src/content/physical.test.js.
- The page says the official measurement at the test is final and gives no medical advice.

## Marking rules and cut-offs (marks calculator)
- Data lives in src/content/marking/in.json: one entry per exam with the notice number, link, paragraph and date checked, question count, marks per question, the negative mark as a fraction, minimum qualifying percent by category, and last cycle's cut-off.
- Marking and qualifying marks come only from the official notice PDF. Cut-offs come only from an official result PDF. Coaching and news pages are only leads to find the official file.
- When a value cannot be read from an official file, the entry says "unconfirmed" and links the official page, and the calculator says so on that tab. An unconfirmed cut-off has no numbers.
- The calculator shows raw marks only. It never predicts a normalised score, and the cut-off line says normalised marks can be higher or lower.
- src/content/marking.test.js keeps a second copy of every number typed from the notices, and checks the file agrees with the question counts and marks in the exam packs.
- Every exam pack with a confirmed pattern (sections with question counts, marks and a numeric negative mark) is scored by `src/content/calcExams.js`, section by section. Exam-specific rules (a different cut per section, qualifying-only sections, pass marks from a notice paragraph) live in `src/content/scoring/in.json` with their official source.
- Past cut-offs live only in `src/content/cutoffs/in.json`: one table per cycle with the official result PDF, its date and paragraph, the full marks and whether the marks are normalised, raw or not stated. A category the notice does not give stays empty. Never use coaching site numbers. The same tables feed the cut-off history pages and the calculator.

## Normalisation explainer
- `src/content/normalisationSources.js` names each official notice and whether we could open it. The page quotes the method in our own words with the notice's point numbers. The worked example and the calculator's default numbers are made up and say so; the calculator never predicts anyone's marks.

## Physical standards (police, RPF, CAPF, Agniveer)
- Data lives in `src/content/standards/in.json`: one entry per recruitment notice with its official link and reference, the groups as the notice names them, and the limits for men and women. A group or measure we could not read clearly is left out with a note; it is never guessed.
- An entry may also carry `pet` (RRB Group D): the PET numbers in kg, metres and seconds for men and women, `noticeDate`, the notice's own English wording of the standards, `facts` (each with an id, paragraph and both languages, same numbers) and `after` (what follows PET). The PET guide and the 1000 m run checker are built only from it; a test checks it equals the one-line `tests` text and the notice wording. The PET dates come from the exam dates file (stage `physical` of the current cycle), never from the entry.

## General science topic pages (`src/content/science/<country>/<topic>.json`)
- Topics come only from the official notice: RRB CEN 09/2025 para 14.1(c) asks for Physics, Chemistry and Life Sciences of Class 10 (CBSE) level. Coaching topic lists are leads only.
- Each file has: slug, order, area (physics, chemistry or life), exams, related practice sets, name, summary, about 600 words of notes in each language, a key facts list, sources, lastChecked and exactly 10 questions in the practice set format.
- Notes and questions are written in our own words at Class 10 level. Never copy NCERT, coaching sites or apps. Facts are checked against free-to-reuse sources (OpenStax books under CC BY 4.0, Wikipedia under CC BY-SA 4.0); the test only accepts those two sites as sources and wants the licence in the source name.
- Sums carry a `check` the test works out again. Every other answer is `checkedBy: "hand"` with a `checkNote` naming the source and section it was checked against.
- Before adding questions, look through the existing science sets so the topic page does not repeat their questions.
- No ad slot on these pages: the quiz sits inside the page.

## Maths and reasoning notes pages (`src/content/notes/<country>/<topic>.json`)
- Topics come only from the official notice: RRB CEN 09/2025 para 14.1 lists the Mathematics and the General Intelligence and Reasoning topics. Each file keeps the notice's own name for its topic in `syllabusItem` (for example "Time and Distance" or "Directions"), and the page shows it with a link to the notice. The notice says its list is illustrative, not complete, and the page says so. Coaching sites are used only to see which topics people look for; nothing is copied from them.
- Each file has: slug, order, area (maths or reasoning), syllabusItem, exams, the two related practice sets, name, summary, about 500 words of notes in each language, a formula box (`formulas`, a label and a formula each), exactly 3 worked examples, sources (the official notice) and lastChecked.
- Notes, formulas and examples are written from scratch in our own words, at Class 8 to 10 level, with numbers that work out to whole numbers or simple decimals.
- Every worked example carries a `check` object with its numbers (for example `{ "kind": "si", "p": 5000, "r": 8, "t": 3, "answer": 1200 }`). `src/content/notes.test.js` works each answer out again with its own small functions in `src/content/notesSolvers.js` (percentages, ratio shares, simple and compound interest, time and work, speed and trains, a BODMAS calculator, number series rules, and walks and turns for directions). No `eval` is used. The test also checks that the question shows the numbers the check uses, that the answer text in both languages says the same number (and direction), and that every number in the Hindi text matches the English text.
- Each notes page links to its two practice sets, and each of those set pages links back (`notesForSet` in `src/content/notes.js`). The test fails if a set does not exist or does not link back.
- No quiz and no ad slot on these pages: the practice sets are the practice.

## General awareness notes pages (`src/content/awareness/<country>/<topic>.json`)
- They live on the same notes index and address (`/<country>/<lang>/notes/<topic>/`) as the maths and reasoning notes, in their own section "General Awareness" (area `awareness`). The files are kept in a separate folder and loader (`src/content/awareness.js`) because their shape is different: a quick facts box and a quiz instead of formulas and worked examples.
- Syllabus: RRB CEN 09/2025 para 14.1 (general awareness on science and technology, sports, culture, personalities, economics, politics and any other subject of importance) and the SSC GD 2026 notice para 12.1.11.2 (sports, history, culture, geography, economic scene, general polity including the Indian Constitution, scientific research). RRB NTPC also has a GA section, but its notice is not confirmed here, and the page says so. Each file keeps the notice wording that fits it in `syllabusItem` (English and Hindi).
- Each file has: slug, order, area, syllabusItem, exams, related sets (may be empty), name, summary, about 500 words of notes in each language (the test allows 400 to 650 English words), a quick facts box (`facts`, at least 5), exactly 15 questions, sources and lastChecked.
- Stable facts only: no current office holders and no "who won this year". Facts that are in flux (for example the number of railway zones) are explained in the notes but not asked.
- Every fact and answer is checked against an official page where one can be read (india.gov.in and Know India, PIB, RBI, SEBI, ISRO, Indian Railways, NCERT, the Department of Economic Affairs, Arthapedia of the Indian Economic Service). If none can be read, Wikipedia is used. Every question is `checkedBy: "hand"` with a `checkNote` that names the page read, its address and the date. Coaching sites are only a lead for which topics people look for; nothing is copied, and every question is written from scratch.
- `src/content/awareness.test.js` checks: the 8 topics in order, both languages, the same numbers in English and Hindi for every notes paragraph, fact, question, option and explanation, exactly 15 questions, 4 different options and one answer index each (via `questionProblems`), a checkNote on every question, sources on allowed hosts, real exams, and that each related set exists, is a general awareness set and links back (`awarenessForSet`).
- The quiz uses the shared practice engine. Its id is `notes-<slug>`, so saved progress never clashes with a set slug; the test checks this. On the result screen it leads to the first related set, if there is one.
- No ad slot on these pages.

## English and Hindi language notes pages (`src/content/language/<country>/<topic>.json`)
- Six English topics (error spotting, fill in the blanks, synonyms and antonyms, one-word substitution, idioms and phrases, reading comprehension) and six Hindi topics (संधि, समास, पर्यायवाची और विलोम, मुहावरे, वाक्य शुद्धि, अपठित गद्यांश) for the SSC GD language section. They use the same notes index, address (`/<country>/<lang>/notes/<topic>/`), page and quiz as the general awareness notes, in two new sections "English Language" and "Hindi Language" (areas `english` and `hindi`). The loader is `src/content/language.js`; slugs start with `english-` or `hindi-`.
- Same file shape as the general awareness pages. English topics: questions in English on both sides, with Hindi notes and explanations on the Hindi side (as in `english-grammar-set-1`). Hindi topics: an English instruction on the English side, Devanagari items, and the same Devanagari options on both sides (as in `hindi-vilom-set-1`). Reading passages are written for the site and stay in their own language on both sides.
- Syllabus: the pages link the official SSC GD 2026 notice but state no section name, question count or marks from it, because the notice could not be opened from where these pages were written. Add those only after reading the notice itself, with its paragraph number.
- Every answer is checked by hand against a dictionary or grammar reference that could be read: British Council LearnEnglish and Merriam-Webster for English; Hindi Wikipedia (संधि, समास, मुहावरा), English Wikipedia (Hindustani grammar), the Rekhta dictionary and the Southern Railway Rajbhasha Hindi Praveen course material for Hindi. Passage questions say the answer is stated in our own passage. Items that could not be confirmed were left out.
- No item word or sentence repeats one in the existing English and Hindi practice sets; the test checks this.
- `src/content/language.test.js` checks: the 12 topics in order, both languages, the same numbers in English and Hindi, 400 to 650 words of notes, at least 5 facts, exactly 15 questions with ids `en-xxx-nn` or `hi-xxx-nn`, one answer among 4 different options (via `questionProblems`), a checkNote with the date read, sources on allowed hosts, SSC GD as the exam, related sets of the same subject that link back (`languageForSet`), the `notes-` quiz id, and no repeat of an existing set question.
- No ad slot on these pages.

## Typing passages (`src/content/typing/passages.js`)
- Write every passage fresh for the site. Never copy from a book, a coaching site, a past paper or another typing site.
- Everyday topics with no facts to check (home, walks, rain, travel, study habits). No names of real people, no numbers that could be wrong.
- English: plain words and normal punctuation, no curly quotes or long dashes. Hindi: Devanagari only, simple words, correct matras, । at the end of a sentence.
- About 200 words each, 10 per language. A test checks the count, the length, the spacing and the script.
- Typing rules on the page (format, speed bars, mistakes) come only from an official RRB notice, named with its CEN number, date and point number. Anything a notice does not say (which errors are half mistakes, backspace) is said to be not confirmed.

## Study plan pages (`src/content/studyPlans/<country>.js`)
- The guide is our own short advice. Every number in it (questions, minutes, marks, negative marking) must be in the exam pack; `counts` repeats the section counts the guide names and a test checks them against the pack.
- The plan only links to pages that exist (a test builds every choice in both languages). Section time comes only from the pack's official section counts. Topic order comes from the official topic map where one exists (RRB Group D); otherwise it is our practice list order and the page says so.

## Topic weightage pages (`src/content/weightage/<country>.js`)
- Topics are the ones the official notice lists, in its order and words (maths and reasoning must equal the exam pack's `syllabus` lists; a test checks). Section question counts and marks come from the exam pack.
- `perShift` (questions per topic in a shift) stays `null` until it is counted from official question papers or response sheets published on an RRB (or other exam body) site. Never from coaching tables or general knowledge. The page then says "Not yet checked from official papers".
- Each topic links only to notes or practice pages that exist (a test checks); a topic with none shows "Coming soon" with no link. The study order is our suggestion, worked out only from the official section counts.
