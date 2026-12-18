# 02 Architecture

## In one line
Question files are turned into finished HTML pages at build time; in the browser, React wakes up those pages so answers can be tapped and progress saved.

## Folders
- `src/config.js` site name, address, ad switch, contact email.
- `src/content/` all content. `exams/<country>/*.js` exam packs. `sets/<country>/*.json` practice sets. `catalog.js` loads them (build time only).
- `src/app/` the page picker (`routes.js` turns an address into a page and back) and `App.jsx`.
- `src/pages/` one component per page type.
- `src/features/practice/` the practice set engine (answer tapping, score, saving progress).
- `src/features/daily/`, `mock/`, `marks/`, `typing/` the daily quiz, mock tests, marks calculator and typing test. `src/app/toolData.js` builds their page data (the daily pool, each mock's questions).
- `src/content/stages/<country>.js` later exam stages (RRB NTPC CBT 2), loaded by `src/content/stages.js`. A stage is a pack of its own (own id, sections, marking, official source) tied to its exam by `exam` and `stage`; it is kept out of `exams/` so it is not listed as a separate exam. Practice sets with `"stage": "cbt-2"` belong only to that stage: `setsForExam` and the mock pool (`sameStage` in catalog.js) keep them out of the first stage and of every exam that borrows its sets. `src/app/stageData.js` builds the stage's guide, practice and mock pages (route kinds `stage`, `stagePractice`, `stageMock`); the mock reuses `mockFromPack` in toolData.js and the normal mock page and exam screen.
- PET pages (RRB Group D): `src/app/petData.js` and `petFaq.js` build the guide (`/in/<lang>/<exam>/pet/`, kind `pet`) and the 1000 m run checker (`/in/<lang>/<exam>/pet/checker/`, kind `petChecker`) for every standards entry with a `pet` block; pages `src/pages/PetPage.jsx` and `PetCheckerPage.jsx`; parts in `src/features/pet/` (`runTime.js` reads and checks a time, a time equal to the limit passes; `petStore.js` keeps the fastest time per exam and standard in localStorage key `readyprep.pet.v1`; `PetProgress.jsx` shows it in "Your progress" on the country home). No ads on either page.
- `src/content/typing/passages.js` typing test passages, written for the site (10 per language).
- Typing test parts: `TypingTest.jsx` (state), `TypingSetup.jsx` (choices), `TypingArea.jsx` (clock, passage, box), `RrbExam.jsx` (warm-up, break, 10 minute test), `typingScore.js` (RRB formula).
- `src/app/searchIndex.js` builds the site search index for each country and language from `allRoutes()` (build time). `src/content/searchAliases.js` is the Hinglish word list. `src/features/search/` is the search page part: `SiteSearch.jsx` (box and states), `matchSearch.js` (ranking), `useSearchIndex.js` (fetch on first use), `SearchResults.jsx`, `SearchIdeas.jsx`. `src/shared/lib/searchText.js` holds the word rules shared by both sides.
- `src/shared/ui/` header, footer, layout, ad slot, the home page search box. `src/shared/lib/` small helpers. `src/shared/i18n/` all interface words.
- `src/entryClient.jsx` runs in the browser. `src/entryServer.jsx` renders pages at build time.
- `scripts/prerender.js` writes one HTML file per address. `scripts/sitemap.js` writes sitemap.xml.
- `scripts/checkDeploy.js` (`npm run check:deploy`) checks the built dist folder is ready for Cloudflare Pages; its helpers are in `scripts/deployChecks.js`.

## How a page is made
1. `routes.js` lists every address from the content (countries, languages, exams, sets).
2. For each address, `pageData.js` picks only the data that page needs (one set, or a list of set titles).
3. `entryServer.jsx` renders the page to HTML with that data. The data is also written into the page as `<script type="application/json" id="page-data">`.
4. In the browser, `entryClient.jsx` reads that block and hydrates the same component. The browser bundle never contains the whole question bank, so it stays small however many sets we add.

Links between pages are normal links (full page loads). Pages are small and static, so this is fast and simple.

## Site search
`scripts/prerender.js` writes `/data/<country>/<lang>/search.json` next to the question bank. The search page (`/<country>/<lang>/search/`, noindex) fetches it the first time the box is used, then matches in the browser as the visitor types. The header links to the search page; the country home has a plain form that opens it with `?q=`.

## Search engines (SEO)
At build time `src/app/pageSeo.js` writes each page's title and description for real searches (exam guides from `seoExam.js`, the year only from `examYears.js`), `pageExtras.js` adds the breadcrumb trail, the exam FAQ (`examFaq.js`, built only from pack fields) and the "Related" and "Useful for" links, and `structuredData.js` turns the visible trail and FAQ into JSON-LD in the head. `src/app/lastmod.js` gives the sitemap date from each page's own "last checked" date. After a build, `npm run audit:seo` (scripts/seoAudit.js) reports every page's gaps; `npm run check:deploy` runs the same audit and fails on duplicate or missing titles, missing descriptions or canonicals, more than one H1, or structured data that does not match the page.

## Saving progress
`src/features/practice/progressStore.js` keeps `{ setSlug: { best, last, total, at } }` in localStorage under one key. The daily quiz (`readyprep.daily.v1`) and mocks (`readyprep.mocks.v1`) have their own keys. If storage is blocked (private mode), practice still works; only saving is skipped.
Wrong answers (`readyprep.mistakes.v1`, each with a revision step and due day), saved questions (`readyprep.saved.v1`), pages saved for offline (`readyprep.offline.v1`) and the exam screen choice (`readyprep.examscreen.v1`) have their own keys too. The My mistakes and Saved questions pages can clear their own data after a second tap.

## Offline use
`scripts/prerender.js` writes `/manifest.webmanifest`, the app icons (drawn by `scripts/pwaIcons.js`) and `/sw.js`, which `scripts/buildSw.js` makes from `src/sw/swCore.js` and `src/sw/swMessages.js` plus the build version (a hash of the kept files) and the list of files kept at install. The worker is registered by `src/shared/lib/offlineClient.js` in production only. Build files are served cache-first; pages and data stale-while-revalidate; with no internet and no kept copy, `/en/offline/` or `/hi/offline/` is shown. "Save for offline" on practice set and mock pages asks the worker to keep that page.

## Adding a country later
A new exam is a new file in `src/content/exams/<country>/`. A new country needs its entry in `src/content/countries.js`, its languages and its sets. No engine changes.
