# 05 Deploy (not done yet; needs the owner's yes)

How to put ExamTestify on the internet with Cloudflare Pages. Nothing here is done yet. Every step is the owner's to do, or needs the owner's yes. Cloudflare facts were read on Cloudflare's own pages on 17 Dec 2026 (link under each step).

Note: the GitHub repo codingByMasi/Prepready is **public** right now. Anyone can read the code and the questions. You can make it private at any time; Cloudflare Pages builds a private repo the same way.

## What it costs
- Cloudflare Pages free plan: nothing per month. Visits to static pages are "free and unlimited" on free and paid plans (https://developers.cloudflare.com/pages/functions/pricing/). ExamTestify has no server code, so every visit is a static visit.
- Free plan limits (https://developers.cloudflare.com/pages/platform/limits/): 500 builds a month, 1 build at a time, 20 minutes per build, 20,000 files per site, 25 MiB per file, 100 custom domains per project. Today the site is about 210 files and builds in under a minute.
- Watch the 500 builds: each push to main and each push to a PR branch is one build. A new PR every 2 hours, with a few pushes each, can pass 500 in a month. If it gets close, stop preview builds for PRs (step 5) or slow the idea routine down.
- The only money spent is the domain name, paid each year to the shop you buy it from.

## Steps

1. **Buy the domain.** Buy examtestify.com (your purchase). The code already uses `https://examtestify.com` (src/config.js, `siteUrl`). If you buy a different name, change `siteUrl` first, because every canonical address, the sitemap and robots.txt use it.

2. **Make a Cloudflare account** on the free plan at cloudflare.com.

3. **Create the Pages project from GitHub** (https://developers.cloudflare.com/pages/get-started/git-integration/). In the dashboard: Workers & Pages > Create application > continue to Pages > Import an existing Git repository > GitHub. Let Cloudflare see the repo codingByMasi/Prepready, pick it, press Begin setup.
   - From that page: a project connected to Git "cannot switch to Direct Upload later". That is fine for us.

4. **Build settings**, on the same screen (https://developers.cloudflare.com/pages/configuration/build-configuration/):
   - Project name: `examtestify` (gives a test address like examtestify.pages.dev; Cloudflare adds letters if the name is taken).
   - Production branch: `main`.
   - Framework preset: React (Vite).
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: leave empty.
   - Node version: nothing to type. The repo has a `.nvmrc` file (22.23.4), and Cloudflare reads `.nvmrc` (https://developers.cloudflare.com/pages/configuration/build-image/). If a build ever says Node is too old, add the variable `NODE_VERSION` with value `22.23.4` under Settings > Variables and Secrets.
   - Press Save and Deploy. When the log says it finished, open the pages.dev address it shows.

5. **Preview builds for PRs** (https://developers.cloudflare.com/pages/configuration/preview-deployments/). Each PR from a branch of this repo gets its own preview address, `<code>.examtestify.pages.dev`, updated on every push. Open it to look at a PR before you merge.
   - Previews are public, but Cloudflare sends `X-Robots-Tag: noindex` on them, so Google does not list them. Our `public/_headers` also marks every `*.pages.dev` address noindex (Cloudflare's own example on https://developers.cloudflare.com/pages/configuration/headers/), so only examtestify.com shows in Google.
   - To let only your Cloudflare account see previews: Settings > General > Enable access policy.
   - To save builds, turn off automatic preview builds in the project's build settings.

6. **Connect examtestify.com and www** (https://developers.cloudflare.com/pages/configuration/custom-domains/):
   - A bare domain like examtestify.com (an "apex" domain) must be a Cloudflare zone. In Cloudflare: Add a site > examtestify.com > Free. Cloudflare shows two nameservers; enter them where you bought the domain, in place of theirs. Wait until Cloudflare says the site is active (minutes to a day).
   - Then Workers & Pages > examtestify > Custom domains > Set up a custom domain > `examtestify.com`. Cloudflare adds the DNS record and HTTPS. The domain shows the site only once a production build exists.
   - www: send www.examtestify.com to examtestify.com with a Cloudflare Bulk Redirect. A `_redirects` file in the repo cannot redirect a whole domain, so we do not add one. Steps from https://developers.cloudflare.com/pages/how-to/www-redirect/: Bulk Redirects > create a list with Source `www.examtestify.com`, Target `https://examtestify.com`, Status 301, and tick Preserve query string, Subpath matching, Preserve path suffix and Include subdomains. Create a Bulk Redirect Rule that uses the list. In DNS add a record: type A, name `www`, IPv4 `192.0.2.1`, Proxied.

7. **Check the live site**, on a computer and on a phone:
   - https://examtestify.com/ shows the country picker; /in/hi/ and /in/en/ open.
   - https://www.examtestify.com/in/hi/ moves to https://examtestify.com/in/hi/.
   - https://examtestify.com/in/hi (no slash at the end) lands on /in/hi/. Cloudflare's page says /about/index.html is sent to /about/, but does not say what happens to a missing end slash, so check this by hand. Every link and canonical address on the site already ends in a slash.
   - A made-up address like /no-such-page/ shows our 404 page. Because we ship a 404.html, Cloudflare shows it for unknown addresses instead of the home page (https://developers.cloudflare.com/pages/configuration/serving-pages/).
   - https://examtestify.com/robots.txt and /sitemap.xml open.
   - In a practice set: tap an answer, see the solution, reload, and the progress is still there.

8. **Google Search Console and Bing Webmaster Tools.** Add examtestify.com in Search Console (a Domain property gives a TXT record; add it in Cloudflare DNS). Submit `https://examtestify.com/sitemap.xml`. In Bing Webmaster Tools, import the site from Search Console, or add it and submit the same sitemap. Then request indexing for the home page and the three exam guides first.

9. **AdSense later.** Apply only once 40 to 60 pages show as indexed in Search Console. Then set `ads.publisherId` and `ads.enabled` in src/config.js. Ad code loads from Google's servers, which the security policy in `public/_headers` blocks today, so that same PR must add Google's ad addresses to the policy and update the Privacy page.

## Pre-launch checklist
- [ ] `contactEmail` in src/config.js is a real inbox you read (the Contact page and every "Report a mistake" button use it).
- [ ] `npm test`, `npm run build` and `npm run check:deploy` all pass on main.
- [ ] Pages checked on a phone: home, an exam guide, a practice set, a mock test, typing test and marks calculator, in Hindi and English.
- [ ] 10% of answers re-checked by a person (sets picked at random, mostly the ones marked checked by hand).
- [ ] Exam dates page: every "last checked" date is recent.
- [ ] Repo public or private: decided on purpose.

## What `npm run check:deploy` checks
Run it after `npm run build`. It fails if dist has no index.html, 404.html, robots.txt, sitemap.xml or _headers; if robots.txt has no Sitemap line on siteUrl; if a sitemap address has no page; if a page has no canonical address on siteUrl, or one that points to another page (404.html is skipped, it is noindex); if a page links to a missing page or file on the site; or if a page has inline code the security policy would block. An empty `contactEmail` is only a warning. It cannot see links that appear only after JavaScript runs (for example on a result screen).
