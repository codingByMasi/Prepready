// Builds sitemap.xml (every page with its language versions) and robots.txt.
const esc = (s) => s.replace(/&/g, '&amp;');

export function buildSitemap(ssr, today) {
  const { config } = ssr;
  const urls = ssr.allRoutes().filter((r) => !ssr.isNoindex(r)).map((r) => {
    const alts = ssr.langsFor(r).map((l) => `    <xhtml:link rel="alternate" hreflang="${ssr.hreflang(r, l)}" href="${esc(config.siteUrl + ssr.pathFor({ ...r, lang: l }))}"/>`);
    return ['  <url>', `    <loc>${esc(config.siteUrl + ssr.pathFor(r))}</loc>`, `    <lastmod>${today}</lastmod>`, ...alts, '  </url>'].join('\n');
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls.join('\n')}\n</urlset>\n`;
}

export const buildRobots = (siteUrl) => `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
