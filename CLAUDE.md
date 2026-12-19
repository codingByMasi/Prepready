# CLAUDE.md - Project rules for ExamTestify

A free exam practice website. Practice sets with worked answers, mock tests and small exam tools. No login, nothing to pay, no backend in version 1. Launch with India (RRB Group D, RRB NTPC, SSC GD) in Hindi and English, then add other countries a little every day.

The owner is not deeply technical. Explain decisions in short, plain words. Be honest about what is not tested and what is guessed. Never write the owner's full name anywhere in the site, the repo or PRs.

Every change must serve two goals: more people reaching the site (search, sharing) and getting approved by Google AdSense (real, useful, original pages).

## Stack
- Vite + React (plain JavaScript) + plain CSS. No other library without a written reason in docs/09-decisions.md.
- Every page is written out as real HTML at build time (React server render in scripts/prerender.js), then React takes over in the browser for the interactive parts.
- The browser bundle never imports question files. Each page carries its own data in a `<script type="application/json" id="page-data">` block.
- Progress is saved only in the visitor's browser (localStorage). No accounts in version 1.
- Host: Cloudflare Pages (free). Nothing is deployed or made public without the owner's yes.
- The site name and address live in ONE place: src/config.js.

## Addresses
- `/` world home (country picker).
- `/<country>/<lang>/` country home, for example `/in/hi/`.
- `/<country>/<lang>/<exam>/` exam guide, for example `/in/en/rrb-group-d/`.
- `/<country>/<lang>/practice/` all practice sets; `/<country>/<lang>/practice/<set>/` one set.
- `/<country>/<lang>/daily-quiz/`, `/<country>/<lang>/marks-calculator/`, `/<country>/<lang>/typing-test/`, `/<country>/<lang>/<exam>/mock-test-<n>/`.
- `/<lang>/about/`, `/<lang>/how-we-check/`, `/<lang>/privacy/`, `/<lang>/contact/`.
- Every page lists its other language versions (hreflang) and has one canonical address.

## Content (the most important rules)
- Read docs/03-content-rules.md before writing any question.
- Original questions only. Never copy past papers, coaching material or another site's questions.
- One page = one practice set of 10 to 20 questions on one topic, with a short topic explanation and a worked solution for every question. Never one page per question.
- Every question has English and Hindi text, 4 options, one answer, an explanation in both languages, and a `check`.
- `npm test` recomputes every maths answer from its `check` and fails if the answer is wrong, if two options are equal, or if Hindi and English differ in shape.
- A question that a script cannot check must say `"checkedBy": "hand"` with a `checkNote`, and is reviewed by a person before it goes live.
- Exam patterns (sections, time, marking) come from the official notice or a named source, with a "last checked" date shown on the page.
- Grow slowly: a few strong sets a day beats hundreds of weak pages.

## Ads
- Ad slot components exist but stay OFF through a switch in src/config.js.
- Never place an ad inside a running test, next to answer buttons, or above the first question.
- Apply to AdSense only once 40 to 60 solid pages are indexed by Google.

## Code rules
- Names: components PascalCase.jsx, everything else camelCase.js, CSS classes kebab-case.
- One job per file. Under 200 lines (text and content files excepted).
- Every file starts with a one-line comment saying what it is for (JSON content files excepted).
- Imports go one way: pages and features may use shared. Shared never imports from pages.
- No words inside components. All interface text lives in src/shared/i18n/en.js and hi.js with the same keys. A test checks this.
- Tests sit next to the code as *.test.js.

## Accessibility, mobile, browsers
- Mobile first. Most users are on cheap Android phones on slow data. Keep pages light; no web fonts, no video.
- 48px minimum tap size, large text, visible keyboard focus, a label on every input, respect reduced motion.
- Must work from 320px wide phones up to wide desktops, with no sideways scrolling.
- Chrome, Edge, Firefox, Safari (including iPhone), Samsung Internet. Say plainly which were tested.
- Pages must still show every question and its answer if JavaScript fails (answers sit in a "Show answer" box).

## Safety and legal
- No secrets in the code. Security headers in public/_headers.
- No tracking that sends personal data. If analytics are added later, update the Privacy page first.
- Only MIT, Apache, BSD, ISC, 0BSD, Zlib or OFL licences.
- Link to official notices and answer keys; never copy them.

## How to work
1. Plan first. Build one step at a time from docs/06-roadmap.md.
2. Each step: write, `npm test`, `npm run build`, check the pages at 360px wide, then open a PR. Never merge without the owner's yes.
3. After each step list what changed and what to check by hand.
