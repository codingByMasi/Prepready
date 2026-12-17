// SEO audit of the built site: reads every page in dist and reports title, description, H1, canonical, hreflang, sitemap, link and image gaps.
// "npm run audit:seo" prints the full report; scripts/checkDeploy.js uses seoAudit() and fails on its hard errors.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fileToPath, sitemapLocs, toSitePath } from './deployChecks.js';
import { auditPages, countByKind } from './seoChecks.js';

function listHtml(dist, dir = dist) {
  return readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = join(dir, e.name);
    if (e.isDirectory()) return listHtml(dist, full);
    return e.name.endsWith('.html') ? [relative(dist, full).replace(/\\/g, '/')] : [];
  });
}

export function seoAudit(dist, siteUrl) {
  const pages = listHtml(dist).filter((f) => f !== '404.html').map((f) => ({ path: fileToPath(f), html: readFileSync(join(dist, f), 'utf8') }));
  const sitemap = existsSync(join(dist, 'sitemap.xml')) ? readFileSync(join(dist, 'sitemap.xml'), 'utf8') : '';
  const sitemapPaths = new Set(sitemapLocs(sitemap).map((loc) => toSitePath(loc, siteUrl)));
  return auditPages(pages, sitemapPaths, siteUrl);
}

// One line per kind: how many pages, and a few examples.
export function summary(list) {
  const counts = countByKind(list);
  return Object.entries(counts).map(([kind, n]) => {
    const eg = list.filter((x) => x.kind === kind).slice(0, 3).map((x) => x.path).join(', ');
    return `${kind}: ${n} (e.g. ${eg})`;
  });
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const root = join(dirname(fileURLToPath(import.meta.url)), '..');
  const { config } = await import('../src/config.js');
  const dist = join(root, 'dist');
  if (!existsSync(dist)) { console.error('No dist folder. Run "npm run build" first.'); process.exit(1); }
  const { errors, warnings, stats } = seoAudit(dist, config.siteUrl);
  console.log(`SEO audit of ${stats.pages} pages.`);
  for (const line of summary(errors)) console.log(`ERROR ${line}`);
  for (const line of summary(warnings)) console.log(`WARNING ${line}`);
  if (process.argv.includes('--list')) for (const w of [...errors, ...warnings]) console.log(`${w.kind}\t${w.path}`);
  process.exit(errors.length ? 1 : 0);
}
