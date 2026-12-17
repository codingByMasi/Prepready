# 09 Decisions

- 2026-12-17 Own server render at build time (react-dom/server) instead of a framework like Next or Astro: the owner already knows Vite + React, there is no server to pay for, and every page is real HTML for Google.
- 2026-12-17 No router library: pages are separate HTML files with normal links. Less code, faster on slow phones.
- 2026-12-17 Page data in a JSON block, not in the bundle: the bundle stays the same size as the question bank grows.
- 2026-12-17 No web fonts: phones already have Hindi (Devanagari) fonts; skipping fonts saves load time.
- 2026-12-17 Questions as JSON with a `check` expression recomputed in tests, so wrong maths answers fail the build.
- 2026-12-17 Site pages (About, Privacy...) live at /<lang>/..., not under a country, because they are the same for every country.
- 2026-12-17 jsdom (MIT, dev only, never shipped to visitors) for one test that wakes every built page in a fake browser and answers a practice set. A real-browser download is blocked in the build machine, so this is the closest automatic check.
- 2026-12-17 Daily quiz picks its questions in the browser from the visitor's own date (a seeded shuffle), so the static page never goes stale and needs no server. The page carries the whole question pool (about 33 KB zipped), which is fine for now; split it if the bank grows past a few thousand questions.
- 2026-12-17 Mock test questions are not written into the page HTML, only shown after Start. The same questions are already on their practice set pages with full solutions, so search engines see no copied text, and a test should not show its questions before it starts. This is the one exception to "every question works without JavaScript"; the page says so.
- 2026-12-17 Mocks take the next block of each section's shuffled pool, so mock 1 and mock 2 share as few questions as the bank allows (RRB Group D science shares 5 for now). When a section has no questions yet (SSC GD English or Hindi), it is left out and the time is cut in the same proportion, and the page says so.
- 2026-12-17 Typing test scoring follows the RRB notice for CEN 06/2024 (5% of mistakes forgiven, each other mistake costs 10 words). We count a wrong, missing or extra word as one full mistake; we do not split half mistakes, because the notice does not list them.
- 2026-12-17 Hindi typing relies on the device's own Hindi keyboard (Unicode). Built-in Remington GAIL and Inscript layouts need a checked key table and are left for later. (Replaced by the next two lines.)
- 2026-12-17 Remington GAIL and Inscript key tables are generated from Keyman's keyboards (github.com/keymanapp/keyboards: remington_gail and basic_kbdinhin), which are MIT-licensed; the copyright line stays in each file and the full licence text is in public/licences.txt. Keys are matched by physical key (KeyboardEvent.code), so they work with a computer keyboard set to English, not with phone keyboards. In Remington, ि is typed after the letter (phonetic order, as Keyman does), not before it as on old typewriters.
- 2026-12-17 Typing scoring normalises text to NFC before comparing words, so फ़ typed as one character or as फ + ़ counts the same.
