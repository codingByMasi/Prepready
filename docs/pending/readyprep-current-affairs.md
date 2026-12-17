# Pending: current affairs from PIB (branch claude/readyprep-current-affairs)

## Changelog
- New current affairs section for India, in English and Hindi, built only from PIB (Press Information Bureau) press releases: a hub, one page per month (items grouped by date, with a jump list and an index by kind of news), a quiz per month and a daily 10-question current affairs quiz.
- First content: 53 news items from 19 November to 17 December 2026 (13 in November, 40 in December), each with a short summary in our own words, a link to its PIB release (the Hindi release where found) and 1 or 2 questions; 105 questions in all.
- Every item shows the PIB credit line, and every page has a "Source of these notes" box with a link to PIB's copyright policy, as the policy asks for the source to be prominently acknowledged.
- The quizzes reuse the practice engine (score, best score saved in the browser, "My mistakes"); each question links to its news item and PIB release. Current affairs questions are in the "My mistakes" question bank.
- The daily current affairs quiz picks 10 questions by the visitor's date from the newest items, the same quiz for everyone on one date.
- Breadcrumb JSON-LD (BreadcrumbList) in the head of every current affairs page, from the same list as the visible breadcrumbs (head.js supports it for any page that gives seo.crumbs).
- Links to the hub from the India home (tool card and the general awareness subject), the notes index, and the guides of exams whose sections, syllabus or pattern facts name general awareness, current affairs or current events (38 guides).
- Content shape test: fails on missing Hindi, a source that is not a pib.gov.in release page, a bad answer index, an answer outside the options, duplicate ids, bad dates and English and Hindi numbers that differ.
- docs/10-current-affairs.md: checklist for adding a new day.
- 12 new pages (6 per language), 525 pages in all; 2,892 tests.

## Roadmap lines
- Add and tick under "From week 9": `- [x] Current affairs from PIB press releases: hub, month pages, monthly quizzes and a daily 10-question quiz, English and Hindi (53 items, 105 questions, 19 Nov to 17 Dec 2026)`
- Add, open: `- [ ] Current affairs: add each day's PIB releases (checklist in docs/10-current-affairs.md), ideally by the daily routine`
- Add, open: `- [ ] Breadcrumb JSON-LD on the other page kinds (head.js already supports seo.crumbs)`

## Check later (add to docs/08-check-later.md)
- No real browser was used. Screen widths (320 px and up), tap sizes and focus were reviewed in the code and CSS only.
- The Hindi PRIDs (urlHi) were found by search as the Hindi versions of the same releases; a person should open a few and confirm they match. Items with no Hindi release found link the English one with "(in English)": 2338498, 2339164, 2343387, 2344962, 2345844, 2346403, 2346724, 2348282, 2348852, 2349238.
- PIB release 2348852 (women's reservation amendment) uses "becomes" in its title but says in its text that the President has given assent; our item follows the text. Recheck when the Gazette notification is out.
- PIB release 2351129 (Youth Olympic Games) spells the boys' 50 kg boxing gold medallist's name differently in different places, so the item does not name him.
- PIB release 2351051 (Amini and A22) gives conflicting builder details for A22, so the item names only Amini's builder.
- India's Human Development Report rank is left out: it was seen only in a link address, not in the release text that was read.
- PIB's list pages (allRel.aspx) and RSS feeds did not load from our servers; releases were found by web search on pib.gov.in. Some releases of these 30 days may be missing.
- The daily current affairs quiz moves forward only when the site is rebuilt, so the content must be added and the site rebuilt each day for it to stay fresh.
