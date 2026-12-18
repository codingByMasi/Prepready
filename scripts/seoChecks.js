// Small pure helpers for the SEO audit: read title, description, H1s, hreflang, JSON-LD, images and main-area links out of built HTML.

const decode = (s) => s
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'")
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
  .replace(/&amp;/g, '&');

// Length as a reader sees it: Hindi letters with their vowel signs count once (grapheme clusters).
const segmenter = new Intl.Segmenter('hi', { granularity: 'grapheme' });
export const visibleLength = (s) => [...segmenter.segment(s || '')].length;

// The <head> part only, so text in the page body cannot look like a head tag.
const headOf = (html) => (html.match(/<head>([\s\S]*?)<\/head>/) || [])[1] || '';

export function titleOf(html) {
  const m = headOf(html).match(/<title>([\s\S]*?)<\/title>/);
  return m ? decode(m[1].trim()) : null;
}

export function descriptionOf(html) {
  const m = headOf(html).match(/<meta name="description" content="([^"]*)">/);
  return m ? decode(m[1].trim()) : null;
}

export const isNoindexHtml = (html) => /<meta name="robots" content="[^"]*noindex/.test(headOf(html));

// The text of every <h1> on the page.
export function h1sOf(html) {
  return [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, '').trim()));
}

// { "en-IN": "https://...", ... } from the hreflang links in the head.
export function hreflangsOf(html) {
  const out = {};
  for (const m of headOf(html).matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)) out[m[1]] = decode(m[2]);
  return out;
}

// Every JSON-LD block, parsed. A block that is not valid JSON comes back as { error }.
export function jsonLdOf(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => {
    try { return JSON.parse(m[1]); } catch { return { error: 'not valid JSON' }; }
  });
}

// The page's own content: inside <main>, without the header and footer that every page shares.
export const mainOf = (html) => (html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';

// Links in the main area only (href="..."), decoded.
export const mainLinks = (html) => [...mainOf(html).matchAll(/\shref="([^"]*)"/g)].map((m) => decode(m[1]));

const allLinks = (html) => [...html.matchAll(/\shref="([^"]*)"/g)].map((m) => decode(m[1]));

// Site paths a list of links points to, other than the page itself.
function sitePaths(links, siteUrl, self) {
  return new Set(links.map((h) => (h.startsWith(siteUrl) ? h.slice(siteUrl.length) || '/' : h))
    .filter((h) => h.startsWith('/') && !h.startsWith('//')).map((h) => h.split('#')[0].split('?')[0]).filter((h) => h && h !== self));
}

// <img> tags with no alt attribute (alt="" is allowed: it marks a picture that only decorates).
export const imagesWithoutAlt = (html) => [...html.matchAll(/<img\b[^>]*>/g)].filter((m) => !/\salt="/.test(m[0])).length;

// Plain visible text of the main area, spaces squeezed, for comparing with structured data.
export function visibleText(html) {
  return decode(mainOf(html).replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();
}

// The audit itself. pages: [{ path, html }], sitemapPaths: Set of paths, siteUrl. Returns { errors, warnings, stats }.
export function auditPages(pages, sitemapPaths, siteUrl) {
  const errors = [];
  const warnings = [];
  const add = (list, kind, path) => list.push({ kind, path });
  const byTitle = new Map();
  const byDesc = new Map();
  const inbound = new Map();
  const byPath = new Map(pages.map((p) => [p.path, p]));
  for (const p of pages) {
    const { html, path } = p;
    const noindex = isNoindexHtml(html);
    const title = titleOf(html);
    const desc = descriptionOf(html);
    if (!title) add(errors, 'missing title', path);
    else {
      byTitle.set(title, (byTitle.get(title) || []).concat(path));
      if (visibleLength(title) > 60) add(warnings, 'title over 60 characters', path);
    }
    if (!desc) add(errors, 'missing description', path);
    else {
      byDesc.set(desc, (byDesc.get(desc) || []).concat(path));
      if (visibleLength(desc) < 120) add(warnings, 'description under 120 characters', path);
      if (visibleLength(desc) > 160) add(warnings, 'description over 160 characters', path);
    }
    const h1 = h1sOf(html).length;
    if (h1 > 1) add(errors, 'more than one H1', path);
    if (h1 === 0) add(warnings, 'no H1', path);
    if (!/<link rel="canonical" href="[^"]+">/.test(headOf(html))) add(errors, 'missing canonical', path);
    if (noindex && sitemapPaths.has(path)) add(errors, 'noindex page in sitemap', path);
    if (!noindex && !sitemapPaths.has(path)) add(errors, 'indexable page not in sitemap', path);
    if (imagesWithoutAlt(html)) add(warnings, 'image without alt', path);
    for (const ld of jsonLdOf(html)) if (ld.error) add(errors, 'JSON-LD not valid', path);
    // hreflang: each listed version must exist and list this page back.
    const alts = hreflangsOf(html);
    for (const [code, url] of Object.entries(alts)) {
      if (code === 'x-default') continue;
      const other = byPath.get(url.startsWith(siteUrl) ? url.slice(siteUrl.length) || '/' : url);
      if (!other) add(errors, 'hreflang points to a missing page', path);
      else if (!Object.values(hreflangsOf(other.html)).includes(siteUrl + path)) add(errors, 'hreflang not returned', path);
    }
    if (Object.keys(alts).length && !Object.values(alts).includes(siteUrl + path)) add(errors, 'hreflang does not list itself', path);
    // Links out are counted in the page's own content; links in from anywhere on another page (a footer link still lets Google find a page).
    const out = sitePaths(mainLinks(html), siteUrl, path);
    if (!out.size && !noindex) add(warnings, 'no internal links out', path);
    for (const to of sitePaths(allLinks(html), siteUrl, path)) inbound.set(to, (inbound.get(to) || 0) + 1);
    checkStructuredData(html, path, noindex, add, errors, warnings);
  }
  for (const [, paths] of byTitle) if (paths.length > 1) for (const path of paths) add(errors, 'duplicate title', path);
  for (const [, paths] of byDesc) if (paths.length > 1) for (const path of paths) add(warnings, 'duplicate description', path);
  for (const p of pages) if (p.path !== '/' && !isNoindexHtml(p.html) && !inbound.get(p.path)) add(warnings, 'no internal links in', p.path);
  return { errors, warnings, stats: { pages: pages.length } };
}

// Structured data rules: a BreadcrumbList on every indexable page below home whose names match the visible breadcrumb,
// and FAQPage only when every question and answer is shown on the page as written.
function checkStructuredData(html, path, noindex, add, errors, warnings) {
  const blocks = jsonLdOf(html).filter((b) => !b.error);
  const types = blocks.map((b) => b['@type']);
  const crumbs = blocks.find((b) => b['@type'] === 'BreadcrumbList');
  // The world home and each country home (/in/en/) are home pages: no trail above them.
  if (path !== '/' && !/^\/[a-z]{2}\/[a-z]{2}\/$/.test(path) && !noindex && !crumbs) add(warnings, 'no BreadcrumbList', path);
  if (crumbs) {
    const shown = breadcrumbNames(html);
    const names = crumbs.itemListElement.map((i) => i.name);
    if (shown.join(' > ') !== names.join(' > ')) add(errors, 'BreadcrumbList does not match the visible breadcrumb', path);
  }
  const faq = blocks.find((b) => b['@type'] === 'FAQPage');
  if (faq) {
    const text = visibleText(html);
    const hidden = faq.mainEntity.some((q) => !text.includes(squeeze(q.name)) || !text.includes(squeeze(q.acceptedAnswer.text)));
    if (hidden) add(errors, 'FAQPage text not shown on the page', path);
  }
  if (new Set(types).size !== types.length) add(errors, 'same JSON-LD type twice', path);
}

const squeeze = (s) => String(s).replace(/\s+/g, ' ').trim();

// The names in the visible breadcrumb (<nav class="crumbs">): links and the plain last item.
export function breadcrumbNames(html) {
  const nav = (html.match(/<nav class="crumbs"[^>]*>([\s\S]*?)<\/nav>/) || [])[1];
  if (!nav) return [];
  return [...nav.matchAll(/<(?:a|span)\b[^>]*>([\s\S]*?)<\/(?:a|span)>/g)].map((m) => decode(m[1].replace(/<[^>]+>/g, '').trim())).filter(Boolean);
}

// Counts per kind, for the report: { "duplicate title": 12, ... }.
export function countByKind(list) {
  const out = {};
  for (const { kind } of list) out[kind] = (out[kind] || 0) + 1;
  return out;
}
