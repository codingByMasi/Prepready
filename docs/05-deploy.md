# 05 Deploy (not done yet; needs the owner's yes)

Nothing is public until the owner says so.

1. Buy the domain (owner's purchase). The code assumes readyprep.org (src/config.js `siteUrl`).
2. Cloudflare dashboard: Workers & Pages > Create > Pages > connect the GitHub repo.
3. Build command `npm run build`, output folder `dist`, Node version 20 or newer.
4. Add the custom domain in the Pages project. Cloudflare sets HTTPS.
5. Set `contactEmail` in src/config.js to a real inbox before launch (the Contact page and every "Report a mistake" button use it).
6. Google Search Console and Bing Webmaster: add the site, submit `/sitemap.xml`.
7. AdSense: apply only once 40 to 60 pages show as indexed. Then set `ads.publisherId` and `ads.enabled` in src/config.js.
