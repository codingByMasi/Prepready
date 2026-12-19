// After "npm run build": checks the dist folder is ready for Cloudflare Pages. Exits with 1 if anything is broken.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { config } from '../src/config.js';
import { seoAudit, summary } from './seoAudit.js';
import { cloudflareProblems } from './cloudflareLimits.js';
import { buildAdsTxt } from './adsTxt.js';
import { candidateFiles, canonicalOf, fileToPath, inlineCodeProblems, linksIn, looksLikeEmail, sitemapLocs, toSitePath } from './deployChecks.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const { siteUrl, contactEmail } = config;
const errors = [];
const warnings = [];
const fail = (msg) => errors.push(msg);

if (!existsSync(dist)) {
  console.error('No dist folder. Run "npm run build" first.');
  process.exit(1);
}

// 1. The files Cloudflare Pages needs at the top of the build folder.
for (const f of ['index.html', '404.html', 'robots.txt', 'sitemap.xml', '_headers', 'sw.js', 'manifest.webmanifest', 'en/offline/index.html', 'hi/offline/index.html']) {
  if (!existsSync(join(dist, f))) fail(`Missing dist/${f}`);
}

const read = (f) => readFileSync(join(dist, f), 'utf8');
const exists = (f) => existsSync(join(dist, f)) && statSync(join(dist, f)).isFile();

function listHtml(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = join(dir, e.name);
    if (e.isDirectory()) return listHtml(full);
    return e.name.endsWith('.html') ? [relative(dist, full).replace(/\\/g, '/')] : [];
  });
}
const htmlFiles = listHtml(dist);
const pages = htmlFiles.filter((f) => f !== '404.html');

// 2. robots.txt points to the sitemap on the real address.
if (exists('robots.txt') && !read('robots.txt').includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
  fail(`robots.txt has no "Sitemap: ${siteUrl}/sitemap.xml" line`);
}

// 3. _headers still sets the security policy.
if (exists('_headers') && !read('_headers').includes('Content-Security-Policy:')) fail('_headers has no Content-Security-Policy');
// The service worker must never be kept by the browser's own cache, or phones would miss new builds.
if (exists('_headers') && !/^\/sw\.js\n\s+Cache-Control: no-cache/m.test(read('_headers'))) fail('_headers does not mark /sw.js "Cache-Control: no-cache"');

// 4. Every sitemap address has a page, and every page is in the sitemap.
const locs = exists('sitemap.xml') ? sitemapLocs(read('sitemap.xml')) : [];
if (exists('sitemap.xml') && locs.length === 0) fail('sitemap.xml lists no addresses');
const sitemapPaths = new Set();
for (const loc of locs) {
  if (!loc.startsWith(`${siteUrl}/`)) { fail(`Sitemap address not on ${siteUrl}: ${loc}`); continue; }
  const path = toSitePath(loc, siteUrl);
  sitemapPaths.add(path);
  if (!candidateFiles(path).some(exists)) fail(`Sitemap address has no page in dist: ${loc}`);
}
// Pages marked noindex (such as "My mistakes") stay out of the sitemap on purpose.
const notInSitemap = pages.filter((f) => !sitemapPaths.has(fileToPath(f)) && !read(f).includes('<meta name="robots" content="noindex">'));
if (notInSitemap.length) warnings.push(`${notInSitemap.length} page(s) not in the sitemap, e.g. ${notInSitemap.slice(0, 3).join(', ')}`);

// 5. Canonical, internal links and inline code, page by page.
let linkCount = 0;
const broken = new Map();
for (const file of htmlFiles) {
  const html = read(file);
  if (file !== '404.html') {
    const canonical = canonicalOf(html);
    if (!canonical) fail(`No canonical address: ${file}`);
    else if (!canonical.startsWith(`${siteUrl}/`)) fail(`Canonical not on ${siteUrl}: ${file} -> ${canonical}`);
    else if (toSitePath(canonical, siteUrl) !== fileToPath(file)) fail(`Canonical points to another page: ${file} -> ${canonical}`);
  }
  for (const problem of inlineCodeProblems(html)) fail(`${file}: ${problem} would be blocked by the Content-Security-Policy`);
  for (const href of linksIn(html)) {
    const path = toSitePath(href, siteUrl);
    if (!path) continue;
    linkCount += 1;
    if (!candidateFiles(path).some(exists)) broken.set(path, (broken.get(path) || []).concat(file));
  }
}
for (const [path, from] of broken) fail(`Broken internal link ${path} (on ${from.length} page(s), e.g. ${from[0]})`);

// 6. SEO: duplicate or missing titles, missing descriptions or canonicals, more than one H1 and broken structured data fail;
// softer gaps (length, links, pictures) are warnings. "npm run audit:seo -- --list" names every page.
const seo = seoAudit(dist, siteUrl);
for (const line of summary(seo.errors)) fail(`SEO: ${line}`);
for (const line of summary(seo.warnings)) warnings.push(`SEO: ${line}`);

// 7. Cloudflare Pages free-plan limits: file count, file size, _headers rules and line length.
function listAll(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = join(dir, e.name);
    return e.isDirectory() ? listAll(full) : [{ path: relative(dist, full).replace(/\\/g, '/'), size: statSync(full).size }];
  });
}
const allFiles = listAll(dist);
for (const p of cloudflareProblems(allFiles, exists('_headers') ? read('_headers') : '')) fail(`Cloudflare limit: ${p}`);

// 8. ads.txt matches the AdSense publisher id: present with Google's line when there is one, absent when there is none.
const wantAds = buildAdsTxt(config.ads.publisherId);
if (wantAds && (!exists('ads.txt') || read('ads.txt') !== wantAds)) fail('ads.txt is missing or does not match ads.publisherId');
if (!wantAds && exists('ads.txt')) fail('ads.txt exists but ads.publisherId is empty');

// 9. Contact email: a warning only, because the site can go up before the inbox exists.
if (!contactEmail) warnings.push('contactEmail in src/config.js is empty: the Contact page has no address and "Report a mistake" is hidden. Set it before launch.');
else if (!looksLikeEmail(contactEmail)) fail(`contactEmail does not look like an email address: ${contactEmail}`);

console.log(`Checked ${allFiles.length} files (${htmlFiles.length} HTML), largest ${(Math.max(...allFiles.map((f) => f.size)) / 1048576).toFixed(1)} MiB, ${locs.length} sitemap addresses, ${linkCount} internal links.`);
for (const w of warnings) console.log(`WARNING: ${w}`);
for (const e of errors) console.log(`ERROR: ${e}`);
if (errors.length) {
  console.log(`check:deploy failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`check:deploy passed${warnings.length ? ` with ${warnings.length} warning(s)` : ''}.`);
