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
- 10 to 20 questions per set, easy to hard.
- Hindi is written, not machine-translated: simple everyday Hindi, standard exam words (प्रतिशत, साधारण ब्याज, औसत).
- Numbers stay the same in both languages; options in the same order.
- Each explanation shows the working in short steps, ending with the answer.
- Options should be believable mistakes (forgetting to divide by 100, adding instead of subtracting), not silly ones.

## Exam patterns
Each exam pack names its source and `lastChecked` date, and the guide page shows both. Re-check when a new notice comes out.

## Exam dates
- Data: `src/content/dates/in.json`, one row per stage, each with its source link and a top-level `lastChecked` date.
- Sources: only notices and PDFs on ssc.gov.in and the RRB sites (rrbcdg.gov.in and the regional rrb*.gov.in sites). Coaching and news sites are leads only, never a source. The test rejects any other host.
- Status: `confirmed` only when the official notice was opened and shows the date. `notAnnounced` when the official site says nothing yet. `unconfirmed` when a notice may exist but could not be read; the page then says so and links to the official site.
- Hindi values must carry the same numbers as English ones (checked by the test).

## Eligibility rules
- Data: `src/content/eligibility/<country>.json`, one entry per exam cycle with the notice number, link and check date.
- Only official notice PDFs (ssc.gov.in, RRB sites). A cycle whose notice cannot be opened there is `unconfirmed` and carries no age limits, relaxations or qualifications.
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

## Typing passages (`src/content/typing/passages.js`)
- Write every passage fresh for the site. Never copy from a book, a coaching site, a past paper or another typing site.
- Everyday topics with no facts to check (home, walks, rain, travel, study habits). No names of real people, no numbers that could be wrong.
- English: plain words and normal punctuation, no curly quotes or long dashes. Hindi: Devanagari only, simple words, correct matras, । at the end of a sentence.
- About 200 words each, 10 per language. A test checks the count, the length, the spacing and the script.
- Typing rules on the page (format, speed bars, mistakes) come only from an official RRB notice, named with its CEN number, date and point number. Anything a notice does not say (which errors are half mistakes, backspace) is said to be not confirmed.
