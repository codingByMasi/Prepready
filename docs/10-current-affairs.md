# Current affairs: how to add a new day

The current affairs pages (hub, one page and one quiz per month, daily quiz) are built from files in `src/content/currentAffairs/`, one per month, named `<yyyy-mm>.js`. The only source allowed is a PIB press release (pib.gov.in). Why, and what PIB's copyright policy allows, is in docs/09-decisions.md (2026-12-18).

## Checklist for one day

1. Find the day's releases on PIB. Use the release page itself: `https://www.pib.gov.in/PressReleasePage.aspx?PRID=<number>`. Never use a cache, archive, mirror or news site.
2. Pick releases with exam value: schemes and Cabinet decisions, economy figures (GDP, CPI, WPI), international visits and agreements, science and space, defence exercises and ships, sports results, awards, top appointments, and important days. Skip releases that are only speeches without facts.
3. Read the whole release. Skip it if it does not load whole. If two parts of a release disagree, leave that fact out.
4. Find the Hindi version of the same release (it has a different PRID). Check that it is the same release before using it as `urlHi`. If you cannot find it, leave `urlHi` out.
5. Add one item per release to the month's file (create `<yyyy-mm>.js` for a new month, copying the top three lines of an existing file):
   - `id`: `ca-<date>-<short-words>`, for example `ca-2026-12-17-india-eu-fta`. Never change an id once published.
   - `date`: the date of the release, `yyyy-mm-dd`, inside that month.
   - `category`: one of economy, schemes, international, science, defence, environment, sports, awards, appointments, days.
   - `title` and `summary` in `en` and `hi`. The summary is 2 or 3 short sentences in our own words. Never paste PIB text.
   - `source: pib(<English PRID>, <Hindi PRID>)`.
   - `questions`: 1 or 2, each with `question`, `options` (4 in each language, in the same order), `answer` (0 to 3) and `explanation`, in `en` and `hi`.
6. Use only facts stated in the release. No outside facts, no guesses, no rank or number that the release does not give.
7. Hindi: simple words, and the same numbers as the English (write numbers as digits in both, for example `4वें` for "4th", or write the word in both languages). The test compares every number.
8. Spread the right answers across A to D, and make wrong options plainly wrong (never another true fact from the same release that also answers the question).
9. Run the content tests: `npx vitest run src/content/currentAffairs.test.js`. Then the full checks: `npm test`, `npm run build`, `npm run check:deploy`.
10. Add the changelog line (for a branch, in its docs/pending file).

## What the content test checks

`src/content/currentAffairs.test.js` (with `src/content/caItemProblems.js`) fails when:

- an English or Hindi title, summary, question or explanation is missing;
- the source is not a `pib.gov.in` PressReleasePage link, or the name is not PIB;
- an answer index is not 0 to 3, or not one of the item's options (each question needs exactly 4 options per language);
- two items or two questions have the same id, or an id does not start with its date;
- a date is not real or is outside its month file;
- English and Hindi use different numbers, or two options are the same.

## Notes

- The daily quiz uses the questions of the newest items (at least 30), picked at build time, so it moves forward on each rebuild.
- The hub shows the 10 newest items. A new month file adds a month page and a month quiz on its own, and both go into the sitemap.
- Old months stay online. If PIB corrects a release, correct the item and keep its id.
