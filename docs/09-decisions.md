# 09 Decisions

- 2026-12-17 Own server render at build time (react-dom/server) instead of a framework like Next or Astro: the owner already knows Vite + React, there is no server to pay for, and every page is real HTML for Google.
- 2026-12-17 No router library: pages are separate HTML files with normal links. Less code, faster on slow phones.
- 2026-12-17 Page data in a JSON block, not in the bundle: the bundle stays the same size as the question bank grows.
- 2026-12-17 No web fonts: phones already have Hindi (Devanagari) fonts; skipping fonts saves load time.
- 2026-12-17 Questions as JSON with a `check` expression recomputed in tests, so wrong maths answers fail the build.
- 2026-12-17 Site pages (About, Privacy...) live at /<lang>/..., not under a country, because they are the same for every country.
- 2026-12-17 jsdom (MIT, dev only, never shipped to visitors) for one test that wakes every built page in a fake browser and answers a practice set. A real-browser download is blocked in the build machine, so this is the closest automatic check.
