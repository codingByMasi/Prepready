// Builds sitemap.xml (every indexable page with its language versions and the date its content was last checked) and robots.txt.
const esc = (s) => s.replace(/&/g, '&amp;');

export function buildSitemap(ssr, today) {
  const { config } = ssr;
  const urls = ssr.allRoutes().filter((r) => !ssr.isNoindex(r)).map((r) => {
    const alts = ssr.langsFor(r).map((l) => `    <xhtml:link rel="alternate" hreflang="${ssr.hreflang(r, l)}" href="${esc(config.siteUrl + ssr.pathFor({ ...r, lang: l }))}"/>`);
    return ['  <url>', `    <loc>${esc(config.siteUrl + ssr.pathFor(r))}</loc>`, `    <lastmod>${ssr.lastmodFor ? ssr.lastmodFor(r, today) : today}</lastmod>`, ...alts, '  </url>'].join('\n');
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export const buildRobots = (siteUrl) => `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
