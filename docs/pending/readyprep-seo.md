# Pending: readyprep-seo (branch claude/readyprep-seo)

To fold into docs/CHANGELOG.md and docs/06-roadmap.md when this branch is merged.

## Changelog
- SEO audit of the built site: `npm run audit:seo` (scripts/seoAudit.js, helpers in scripts/seoChecks.js with tests) checks every page for title, description, H1, canonical, hreflang pairs, sitemap and noindex, internal links in and out, pictures without alt, and JSON-LD.
- `npm run check:deploy` now runs the same audit and fails on duplicate or missing titles, missing descriptions or canonicals, more than one H1, invalid JSON-LD, broken hreflang pairs, noindex pages in the sitemap, and breadcrumb or FAQ data that does not match what the page shows. Softer gaps show as warnings.
- Titles written for real searches, in English and Hindi: exam guides "<exam> syllabus 2026" or "<exam> exam pattern" with "free mock test" or "free practice sets" (year only where the pack's source is that year's notice, src/app/examYears.js), mocks "<exam> free mock test <n> (Hindi and English)", sets "<topic> questions for SSC, RRB and police exams set <n>", notes "<topic> notes for competitive exams".
- Every page's title is at most 60 letters and different from every other page; every description is 120 to 160 letters and different, built from the page's own facts (pattern numbers, marking, what the guide covers, which exams a set or notes page is for).
- Visible breadcrumb on every page below a home page, with matching BreadcrumbList JSON-LD.
- Short FAQ on all 54 exam guides (both languages), built only from pack fields: pattern, negative marking with its source, age and education facts, syllabus source, mocks, date checked. Same text as FAQPage JSON-LD.
- Organization and WebSite (with site search) JSON-LD on the world home, using the site name only.
- "Related" block on exam guides (exams of the same group or state, free tools), mocks (the exam guide, free tools) and sets (other sets on the same topic); "Useful for" on sets and notes pages lists every exam whose practice uses them.
- sitemap.xml dates come from each page's own "last checked" date (never later than the build date).
- Shorter, clearer and more specific static titles and descriptions for the home, practice, notes, tools and site pages.

## Numbers (513 pages, both languages)
| Check | Before | After |
| --- | --- | --- |
| Hard errors | 0 | 0 |
| Titles over 60 letters | 197 | 0 |
| Descriptions under 120 letters | 305 | 0 |
| Descriptions over 160 letters | 30 | 0 |
| Duplicate descriptions | 64 | 0 |
| Pages with no internal links in the main area | 8 | 0 |
| Pages without BreadcrumbList (below home, indexable) | 508 | 0 |
| Pages with FAQPage | 0 | 108 |
| Internal links (check:deploy count) | 20,290 | 23,874 |

## Roadmap lines
- [x] SEO audit script and check:deploy SEO gate
- [x] Search-intent titles and descriptions on every page, English and Hindi
- [x] Breadcrumbs with BreadcrumbList on every page below home
- [x] Exam guide FAQ with FAQPage data
- [x] Related and "Useful for" links on guides, mocks, sets and notes
- [x] Sitemap dates from content
- [ ] Submit the sitemap in Google Search Console and Bing Webmaster after launch (owner)

## Check later
- src/app/examYears.js must be updated whenever an exam pack moves to a new notice; until then that exam's title has no year or the old one. The tests check the source name still matches.
- No real browser was used: breadcrumbs, FAQ and Related blocks reuse existing CSS, but 320px width, tap sizes and focus were not looked at on a phone.
- Rich results were not tested in Google's Rich Results Test (it needs the live site). Run it on one guide, one mock and the home page after launch.
- Google shows FAQ rich results mainly for well-known government and health sites and no longer shows the sitelinks search box, so the FAQ and WebSite data may never show as extras in results. They are still valid markup.
- Hindi lengths are counted in letters as seen (grapheme clusters). Google cuts by pixel width, so a few Hindi titles near 60 may still be cut in results.
- All sitemap dates are the build date for now, because every pack was checked in the last few days. They will spread out as content ages.
