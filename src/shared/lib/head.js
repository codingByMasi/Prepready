// Builds the <head> tags for a page: title, description, canonical, language versions and social preview.
import { config } from '../../config.js';
import { hreflang, isNoindex, langsFor, pathFor } from '../../app/routes.js';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function headTags(route, seo) {
  const url = config.siteUrl + pathFor(route);
  const title = route.kind === 'world' ? `${config.siteName}: ${seo.title}` : `${seo.title} | ${config.siteName}`;
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}">`,
    route.kind === 'notFound' ? '' : `<link rel="canonical" href="${esc(url)}">`,
    isNoindex(route) ? '<meta name="robots" content="noindex">' : '',
    `<meta property="og:title" content="${esc(seo.title)}">`,
    `<meta property="og:description" content="${esc(seo.description)}">`,
    `<meta property="og:site_name" content="${esc(config.siteName)}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:url" content="${esc(url)}">`,
  ];
  const langs = langsFor(route);
  for (const l of langs) tags.push(`<link rel="alternate" hreflang="${hreflang(route, l)}" href="${esc(config.siteUrl + pathFor({ ...route, lang: l }))}">`);
  if (langs.length) tags.push(`<link rel="alternate" hreflang="x-default" href="${esc(config.siteUrl + pathFor({ ...route, lang: langs.includes('en') ? 'en' : langs[0] }))}">`);
  if (seo.crumbs?.length) tags.push(crumbsLd(seo.crumbs));
  return tags.filter(Boolean).join('\n    ');
}

// Breadcrumbs as schema.org BreadcrumbList data for search engines; "<" is escaped so text cannot close the tag.
export function crumbsLd(crumbs) {
  const list = { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: config.siteUrl + c.path })) };
  return `<script type="application/ld+json">${JSON.stringify(list).replace(/</g, '\\u003c')}</script>`;
}

// Page data goes in a JSON block that never runs as code. "<" is escaped so text cannot close the tag.
export const dataBlock = (payload) => `<script type="application/json" id="page-data">${JSON.stringify(payload).replace(/</g, '\\u003c')}</script>`;
