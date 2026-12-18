// Checks the sitemap lists pages with their language versions.
import { describe, expect, it } from 'vitest';
import { buildRobots, buildSitemap } from './sitemap.js';

const ssr = {
  config: { siteUrl: 'https://x.org' },
  allRoutes: () => [{ kind: 'world' }, { kind: 'country', country: 'in', lang: 'hi' }, { kind: 'mistakes', country: 'in', lang: 'hi' }],
  isNoindex: (r) => r.kind === 'mistakes',
  langsFor: (r) => (r.country ? ['hi', 'en'] : []),
  hreflang: (r, l) => `${l}-IN`,
  pathFor: (r) => (r.kind === 'mistakes' ? `/in/${r.lang}/mistakes/` : r.country ? `/in/${r.lang}/` : '/'),
};

describe('sitemap', () => {
  it('lists pages and alternates', () => {
    const xml = buildSitemap(ssr, '2026-12-17');
    expect(xml).toContain('<loc>https://x.org/</loc>');
    expect(xml).toContain('hreflang="en-IN" href="https://x.org/in/en/"');
    expect(xml).not.toContain('mistakes');
    expect(buildRobots('https://x.org')).toContain('Sitemap: https://x.org/sitemap.xml');
  });
});

describe('sitemap dates', () => {
  it('uses each page content date when the build gives one', () => {
    const xml = buildSitemap({ ...ssr, lastmodFor: (r, today) => (r.kind === 'world' ? '2026-11-02' : today) }, '2026-12-17');
    expect(xml).toContain('<loc>https://x.org/</loc>\n    <lastmod>2026-11-02</lastmod>');
    expect(xml).toContain('<loc>https://x.org/in/hi/</loc>\n    <lastmod>2026-12-17</lastmod>');
  });
});
