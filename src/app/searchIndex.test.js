// Checks the site search index: every searchable page is in it (from the same list as the sitemap), with a title, kind and right address, in both languages.
import { describe, expect, it } from 'vitest';
import { aliasMap, searchIndex } from './searchIndex.js';
import { allRoutes } from './pageData.js';
import { isNoindex, pathFor } from './routes.js';
import { examsIn, setsIn } from '../content/catalog.js';
import { searchAliases } from '../content/searchAliases.js';
import { tokens } from '../shared/lib/searchText.js';

const index = { en: searchIndex('in', 'en'), hi: searchIndex('in', 'hi') };

describe('search index', () => {
  for (const lang of ['en', 'hi']) {
    it(`lists every page of the ${lang} site except the home pages and the search page`, () => {
      const want = allRoutes()
        .filter((r) => r.lang === lang && (r.country === 'in' || r.kind === 'info') && !['country', 'search'].includes(r.kind))
        .map(pathFor);
      const got = index[lang].items.map((i) => i.u);
      expect([...got].sort()).toEqual([...want].sort());
      expect(new Set(got).size).toBe(got.length);
      expect(got).toContain(`/in/${lang}/mistakes/`);
      expect(got).not.toContain(`/in/${lang}/search/`);
      expect(got).not.toContain(`/in/${lang}/`);
      expect(got.filter((u) => u.startsWith(`/in/${lang}/practice/`) && u !== `/in/${lang}/practice/`)).toHaveLength(setsIn('in').length);
      expect(index[lang].items.filter((i) => i.k === 'exam')).toHaveLength(examsIn('in').length);
    });

    it(`gives every ${lang} result a title, a known kind, a short description and an address on this site`, () => {
      for (const i of index[lang].items) {
        expect(i.t.trim().length, i.u).toBeGreaterThan(0);
        expect(['exam', 'mock', 'set', 'notes', 'tool', 'page'], i.u).toContain(i.k);
        expect(i.d.length, i.u).toBeLessThanOrEqual(161);
        expect(i.u, i.u).toMatch(/^\/[a-z0-9/-]+\/$/);
        expect(i.t, i.u).not.toMatch(/\{\w+\}|searchKind|undefined/);
        expect(i.w, i.u).not.toMatch(/searchkind|undefined/);
      }
    });
  }

  it('uses the page language for titles and adds the other language as search words', () => {
    const en = index.en.items.find((i) => i.u === '/in/en/notes/percentage/');
    const hi = index.hi.items.find((i) => i.u === '/in/hi/notes/percentage/');
    expect(en.t).toBe('Percentage');
    expect(hi.t).toBe('प्रतिशत');
    expect(en.w.split(' ')).toContain(tokens('प्रतिशत')[0]);
    expect(hi.w.split(' ')).toContain('percentage');
    const guide = index.hi.items.find((i) => i.u === '/in/hi/up-police-constable/');
    expect(guide.k).toBe('exam');
    expect(guide.w).toContain('uttar pradesh');
    expect(index.en.items.find((i) => i.u === '/in/en/ssc-gd/mock-test-1/').k).toBe('mock');
    expect(index.en.items.find((i) => i.u === '/in/en/typing-test/')).toMatchObject({ t: 'Typing test', k: 'tool' });
    expect(index.en.items.find((i) => i.u === '/en/privacy/')).toMatchObject({ t: 'Privacy', k: 'page' });
  });

  it('never lists a page that search engines are told to skip, except "My mistakes" and "Saved questions", which visitors look for', () => {
    const hidden = allRoutes().filter(isNoindex).map(pathFor);
    for (const lang of ['en', 'hi']) {
      expect(index[lang].items.map((i) => i.u).filter((u) => hidden.includes(u))).toEqual([`/in/${lang}/mistakes/`, `/in/${lang}/saved/`]);
    }
  });

  it('stays small enough for a phone on slow data', () => {
    for (const lang of ['en', 'hi']) expect(JSON.stringify(index[lang]).length).toBeLessThan(200000);
  });

  it('carries the Hinglish list, and every row means at least one word found on the site', () => {
    const map = index.en.aliases;
    expect(map.ganit).toEqual(expect.arrayContaining(['maths', tokens('गणित')[0]]));
    expect(map[Object.keys(map).find((k) => k.startsWith('sipa'))]).toContain('constable');
    const siteWords = new Set([...index.en.items, ...index.hi.items].flatMap((i) => [...tokens(i.t), ...tokens(i.d), ...i.w.split(' ')]));
    for (const [forms, meanings] of searchAliases) {
      const found = meanings.flatMap((m) => tokens(m)).filter((w) => [...siteWords].some((s) => s.startsWith(w)));
      expect(found.length, forms).toBeGreaterThan(0);
    }
  });

  it('stops the build when one romanised word is in two rows', () => {
    expect(() => aliasMap([['ganit', ['maths']], ['ganith', ['science']]])).toThrow(/two rows/);
    expect(aliasMap([['ganit ganith', ['maths']]])).toEqual({ ganit: ['maths'] });
  });

  it('puts exam guides with mock tests first, then bigger packs, then by address, whatever the order of the pack files', () => {
    const ids = index.en.items.filter((i) => i.k === 'exam').map((i) => i.u.split('/')[3]);
    const pack = (id) => examsIn('in').find((x) => x.id === id);
    const mocks = (e) => (e.patternConfirmed === false || e.mock === false ? 1 : 0);
    const want = [...ids].sort((a, b) => mocks(pack(a)) - mocks(pack(b)) || JSON.stringify(pack(b)).length - JSON.stringify(pack(a)).length || a.localeCompare(b));
    expect(ids).toEqual(want);
    expect(ids.indexOf('rrb-group-d')).toBeLessThan(ids.indexOf('rrb-alp'));
  });
});
