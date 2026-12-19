// After the build: writes one finished HTML file per address, the data files (question bank, search index), 404.html, sitemap.xml, robots.txt, ads.txt,
// and the offline files (manifest, icons, service worker).
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { fillTemplate } from './fillTemplate.js';
import { buildRobots, buildSitemap } from './sitemap.js';
import { buildAdsTxt } from './adsTxt.js';
import { writePwaFiles } from './pwa.js';
import { SW_FILES } from './buildSw.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssr = await import(pathToFileURL(join(root, 'dist-ssr', 'entryServer.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');

let count = 0;
for (const route of ssr.allRoutes()) {
  // "/in/hi/" becomes in/hi/index.html. Cloudflare Pages serves it at the folder address.
  const file = join(dist, ssr.pathFor(route), 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, fillTemplate(template, ssr.renderPage(route)));
  count += 1;
}
for (const f of [...ssr.questionFiles(), ...ssr.searchFiles()]) {
  const file = join(dist, f.path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, f.json);
}
writeFileSync(join(dist, '404.html'), fillTemplate(template, ssr.renderPage({ kind: 'notFound' })));
writeFileSync(join(dist, 'sitemap.xml'), buildSitemap(ssr, new Date().toISOString().slice(0, 10)));
writeFileSync(join(dist, 'robots.txt'), buildRobots(ssr.config.siteUrl));
// ads.txt only once there is an AdSense publisher id; an empty or placeholder file could tell ad buyers no seller is allowed.
const adsTxt = buildAdsTxt(ssr.config.ads.publisherId);
if (adsTxt) writeFileSync(join(dist, 'ads.txt'), adsTxt);
rmSync(join(root, 'dist-ssr'), { recursive: true, force: true });
// Last, because the service worker version is a hash of the finished files it keeps.
const sw = writePwaFiles(dist, ssr.config, SW_FILES.map((f) => readFileSync(join(root, 'src', 'sw', f), 'utf8')));
console.log(`Service worker ${sw.version} keeps ${sw.precache.length} files`);
console.log(`Prerendered ${count} pages and 404.html`);
