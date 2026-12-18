// Small pure helpers for scripts/checkDeploy.js: read sitemap, canonical, links and inline code out of built HTML.

const decode = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");

// Every <loc> address in sitemap.xml.
export function sitemapLocs(xml) {
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => decode(m[1].trim()));
}

// The canonical address of a page, or null if it has none.
export function canonicalOf(html) {
  const tag = html.match(/<link\b[^>]*\brel="canonical"[^>]*>/);
  if (!tag) return null;
  const href = tag[0].match(/\bhref="([^"]*)"/);
  return href ? decode(href[1]) : null;
}

// Turns a site address ("https://examtestify.com/in/hi/" or "/in/hi/") into a path on the site, or null if it is
// another site, a mail link or a page-internal "#" link. Query and "#part" are dropped.
export function toSitePath(href, siteUrl) {
  let path = href;
  if (path.startsWith(siteUrl)) path = path.slice(siteUrl.length) || '/';
  if (!path.startsWith('/') || path.startsWith('//')) return null;
  path = path.split('#')[0].split('?')[0];
  return path || '/';
}

// The files in the build folder that could answer a path, in the order Cloudflare Pages tries them.
export function candidateFiles(path) {
  const clean = path.replace(/^\/+/, '');
  if (path.endsWith('/')) return [`${clean}index.html`];
  if (/\.[a-z0-9]+$/i.test(clean)) return [clean];
  return [`${clean}.html`, `${clean}/index.html`];
}

// The page address a built HTML file is served at: "in/hi/index.html" -> "/in/hi/".
export function fileToPath(file) {
  const f = file.replace(/\\/g, '/');
  if (f === 'index.html') return '/';
  if (f.endsWith('/index.html')) return `/${f.slice(0, -'index.html'.length)}`;
  return `/${f.replace(/\.html$/, '')}`;
}

// Every address a page points to through href or src attributes, decoded. The JSON data block is skipped,
// because inside it quotes are escaped and the regex below does not match.
export function linksIn(html) {
  return [...html.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((m) => decode(m[1]));
}

// Inline code the CSP (script-src 'self'; style-src 'self') would block: inline scripts that run,
// <style> blocks, style="" attributes and onclick-style handlers. JSON data blocks do not run, so they are fine.
export function inlineCodeProblems(html) {
  const problems = [];
  for (const m of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1];
    if (/\bsrc="/.test(attrs)) continue;
    const type = (attrs.match(/\btype="([^"]*)"/) || [])[1] || '';
    if (/^application\/(ld\+)?json$/i.test(type)) continue;
    if (m[2].trim()) problems.push('inline script');
  }
  if (/<style\b/i.test(html)) problems.push('inline <style> block');
  if (/<[a-z][^>]*\sstyle="/i.test(html)) problems.push('style="" attribute');
  if (/<[a-z][^>]*\son[a-z]+="/i.test(html)) problems.push('inline event handler');
  return problems;
}

// A rough check that an email address looks real (something@something.something).
export const looksLikeEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || '');
