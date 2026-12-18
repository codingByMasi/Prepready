// Checks the JSON-LD blocks: breadcrumbs from the visible trail, FAQ only from the shown FAQ, site data only on the world home.
import { describe, expect, it } from 'vitest';
import { config } from '../config.js';
import { breadcrumbList, faqPage, jsonLdFor, webSite } from './structuredData.js';

const crumbs = [{ name: 'Home', href: '/in/en/' }, { name: 'SSC GD', href: '/in/en/ssc-gd/' }];

describe('structured data', () => {
  it('turns the trail into a numbered BreadcrumbList with full addresses', () => {
    const b = breadcrumbList(crumbs);
    expect(b['@type']).toBe('BreadcrumbList');
    expect(b.itemListElement[1]).toEqual({ '@type': 'ListItem', position: 2, name: 'SSC GD', item: `${config.siteUrl}/in/en/ssc-gd/` });
  });

  it('copies FAQ questions and answers as written', () => {
    const f = faqPage([{ q: 'Q?', a: 'A.' }]);
    expect(f.mainEntity).toEqual([{ '@type': 'Question', name: 'Q?', acceptedAnswer: { '@type': 'Answer', text: 'A.' } }]);
  });

  it('adds organization and site search only on the world home, with no person named', () => {
    const world = jsonLdFor({ kind: 'world' }, {});
    expect(world.map((b) => b['@type'])).toEqual(['Organization', 'WebSite']);
    expect(world[0].name).toBe(config.siteName);
    expect(JSON.stringify(world)).not.toMatch(/founder|author|Person/);
    expect(webSite().potentialAction.target.urlTemplate).toBe(`${config.siteUrl}/in/en/search/?q={search_term_string}`);
    expect(jsonLdFor({ kind: 'exam', country: 'in', lang: 'en', exam: 'ssc-gd' }, { crumbs, faq: [{ q: 'Q?', a: 'A.' }] }).map((b) => b['@type'])).toEqual(['BreadcrumbList', 'FAQPage']);
  });

  it('adds nothing to pages kept out of search', () => {
    expect(jsonLdFor({ kind: 'mistakes', country: 'in', lang: 'en' }, { crumbs })).toEqual([]);
    expect(jsonLdFor({ kind: 'notFound' }, {})).toEqual([]);
  });
});
