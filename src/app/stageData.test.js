// Checks the RRB NTPC CBT 2 pages: addresses, sitemap and search listing, the mock built with the official counts, time and marking,
// the FAQ numbers, the breadcrumb, sitemap dates, titles that fit, and the links from the CBT 1 guide and study plan.
import { describe, expect, it } from 'vitest';
import { allRoutes, dataFor } from './pageData.js';
import { isNoindex, langsFor, mocksFor, pathFor } from './routes.js';
import { examsIn } from '../content/catalog.js';
import { poolOf } from '../content/examGroups.js';
import { pageSeo } from './pageSeo.js';
import { pageExtras } from './pageExtras.js';
import { lastmodFor } from './lastmod.js';
import { searchIndex } from './searchIndex.js';
import { mockData } from './toolData.js';
import { textLength } from './seoFit.js';
import { stageBy } from '../content/stages.js';
import { buildSitemap } from '../../scripts/sitemap.js';
import { prepareIndex, searchSite } from '../features/search/matchSearch.js';

const p = stageBy('in', 'rrb-ntpc', 'cbt-2');
const at = (kind, lang, extra = {}) => ({ kind, country: 'in', lang, exam: 'rrb-ntpc', stage: 'cbt-2', ...extra });
const full = (r) => {
  const d = dataFor(r);
  const { seo: base, ...raw } = d;
  const seo = pageSeo(r, raw, base);
  return { seo, ...raw, ...pageExtras(r, raw, seo.title) };
};

describe('RRB NTPC CBT 2 addresses', () => {
  it('builds the guide, practice and mock 1 addresses in both languages', () => {
    const paths = allRoutes().map(pathFor);
    for (const lang of ['en', 'hi']) {
      expect(pathFor(at('stage', lang))).toBe(`/in/${lang}/rrb-ntpc/cbt-2/`);
      expect(pathFor(at('stagePractice', lang))).toBe(`/in/${lang}/rrb-ntpc/cbt-2/practice/`);
      expect(pathFor(at('stageMock', lang, { mock: 1 }))).toBe(`/in/${lang}/rrb-ntpc/cbt-2/mock-1/`);
      for (const u of ['', 'practice/', 'mock-1/']) expect(paths).toContain(`/in/${lang}/rrb-ntpc/cbt-2/${u}`);
    }
    expect(paths.filter((u) => u.includes('/cbt-2/'))).toHaveLength(6);
    expect(dataFor(at('stageMock', 'en', { mock: 2 }))).toBeNull();
    expect(dataFor({ ...at('stage', 'en'), stage: 'cbt-3' })).toBeNull();
  });

  it('lists every CBT 2 page in the sitemap with its Hindi and English versions and its content date', () => {
    const routes = allRoutes().filter((r) => r.stage === 'cbt-2');
    for (const r of routes) {
      expect(isNoindex(r)).toBe(false);
      expect(langsFor(r)).toEqual(['hi', 'en']);
    }
    const ssr = { config: { siteUrl: 'https://x.org' }, allRoutes: () => routes, isNoindex, langsFor, hreflang: (r, l) => `${l}-IN`, pathFor, lastmodFor };
    const xml = buildSitemap(ssr, '2999-01-01');
    expect(xml).toContain('<loc>https://x.org/in/hi/rrb-ntpc/cbt-2/mock-1/</loc>\n    <lastmod>2026-12-18</lastmod>');
    expect(xml).toContain('hreflang="en-IN" href="https://x.org/in/en/rrb-ntpc/cbt-2/practice/"');
    expect(lastmodFor(at('stage', 'en'), '2999-01-01')).toBe(p.lastChecked);
  });

  it('can be found in site search by "cbt 2", "cbt2", "second stage" and "dusra charan"', () => {
    for (const lang of ['en', 'hi']) {
      const index = prepareIndex(JSON.parse(JSON.stringify(searchIndex('in', lang))));
      for (const q of ['cbt 2', 'cbt2', 'ntpc cbt 2 mock', 'second stage', 'dusra charan', 'ntpc दूसरा चरण']) {
        const top = searchSite(index, q).slice(0, 5).map((x) => x.u);
        expect(top.some((u) => u.startsWith(`/in/${lang}/rrb-ntpc/cbt-2/`)), `${lang} ${q}: ${top.join(' ')}`).toBe(true);
      }
    }
  });
});

describe('RRB NTPC CBT 2 mock', () => {
  for (const lang of ['en', 'hi']) {
    it(`mock 1 (${lang}) has the official counts per section, time and marking from the pack`, () => {
      const { mock, pwbd } = dataFor(at('stageMock', lang, { mock: 1 }));
      expect(mock.sections.map((s) => s.questions.length)).toEqual(p.sections.map((s) => s.questions));
      expect(mock.count).toBe(120);
      expect(mock.minutes).toBe(p.minutes);
      expect(mock.skipped).toEqual([]);
      expect(mock.exam).toMatchObject({ id: 'rrb-ntpc-cbt-2', marksPerQuestion: p.marksPerQuestion, negValue: p.negative.value, questions: 120 });
      // PwBD time is only text: the mock keeps the standard time.
      expect(pwbd).toEqual({ min: 120, std: 90 });
      const ids = mock.sections.flatMap((s) => s.questions.map((q) => q.id));
      expect(new Set(ids).size).toBe(120);
      expect(mock.sections.flatMap((s) => s.questions).every((q) => q.set.startsWith('ntpc-cbt-2-'))).toBe(true);
    });
  }

  it('leaves the CBT 1 mocks without any CBT 2 question', () => {
    // RRB NTPC and every exam with mocks that borrows its sets.
    const borrowers = examsIn('in').filter((e) => mocksFor(e).length && poolOf(e).includes('rrb-ntpc')).map((e) => e.id);
    expect(borrowers.length).toBeGreaterThan(5);
    for (const n of [1, 2, 3]) {
      for (const exam of borrowers) {
        const sets = mockData('in', exam, n, 'en').sections.flatMap((s) => s.questions.map((q) => q.set));
        expect(sets.some((s) => s.startsWith('ntpc-cbt-2-')), `${exam} ${n}`).toBe(false);
      }
    }
  });
});

describe('RRB NTPC CBT 2 page data', () => {
  it('builds the guide FAQ only from the pack numbers', () => {
    const d = dataFor(at('stage', 'en'));
    const text = d.faq.map((f) => `${f.q} ${f.a}`).join(' ');
    expect(text).toContain('There are 120 questions in 90 minutes: General Awareness 50, Mathematics 35 and General Intelligence and Reasoning 35.');
    expect(text).toContain('CBT 1 has 100 questions (General Awareness 40, Mathematics 30 and General Intelligence and Reasoning 30)');
    expect(text).toContain('about 45 seconds a question instead of 54');
    expect(text).toContain('get 120 minutes instead of 90 (CEN 05/2024, para 13.2.1)');
    expect(d.compare.total).toEqual([100, 120]);
    expect(d.practiceCount).toBe(120);
  });

  it('groups the 7 practice sets under the three sections', () => {
    const d = dataFor(at('stagePractice', 'hi'));
    expect(d.groups.map((g) => [g.questions, g.count, g.sets.length])).toEqual([[50, 50, 3], [35, 35, 2], [35, 35, 2]]);
  });

  it('has titles that fit search results, without a year, and descriptions of 120 to 160 characters', () => {
    const seen = new Set();
    for (const lang of ['en', 'hi']) {
      for (const r of [at('stage', lang), at('stagePractice', lang), at('stageMock', lang, { mock: 1 })]) {
        const { seo, heading } = full(r);
        expect(textLength(seo.full), seo.full).toBeLessThanOrEqual(60);
        expect(seo.full).not.toMatch(/20\d\d/);
        expect(textLength(seo.description), seo.description).toBeGreaterThanOrEqual(120);
        expect(textLength(seo.description), seo.description).toBeLessThanOrEqual(160);
        expect(heading).toBe(seo.title);
        expect(seen.has(seo.full)).toBe(false);
        seen.add(seo.full);
      }
    }
    expect(full(at('stageMock', 'en', { mock: 1 })).seo.title).toBe('RRB NTPC CBT 2 Mock Test 1 (Free, Hindi & English)');
  });

  it('gives the breadcrumb home > RRB NTPC > CBT 2 > page', () => {
    const names = (r) => full(r).crumbs.map((c) => c.name);
    expect(names(at('stage', 'en'))).toEqual(['Home', 'RRB NTPC', 'CBT 2']);
    expect(names(at('stagePractice', 'en'))).toEqual(['Home', 'RRB NTPC', 'CBT 2', 'Practice sets']);
    expect(names(at('stageMock', 'en', { mock: 1 }))).toEqual(['Home', 'RRB NTPC', 'CBT 2', 'Mock test 1']);
    expect(full(at('stageMock', 'hi', { mock: 1 })).crumbs[2].href).toBe('/in/hi/rrb-ntpc/cbt-2/');
  });

  it('links CBT 2 from the RRB NTPC guide, its study plan and each CBT 2 set, and not from other exams', () => {
    const want = [{ stage: 'cbt-2', name: 'RRB NTPC CBT 2', href: '/in/en/rrb-ntpc/cbt-2/', practice: '/in/en/rrb-ntpc/cbt-2/practice/', mocks: [{ n: 1, href: '/in/en/rrb-ntpc/cbt-2/mock-1/' }] }];
    expect(dataFor({ kind: 'exam', country: 'in', lang: 'en', exam: 'rrb-ntpc' }).stages).toEqual(want);
    expect(dataFor({ kind: 'studyPlan', country: 'in', lang: 'en', exam: 'rrb-ntpc' }).stages).toEqual(want);
    expect(dataFor({ kind: 'exam', country: 'in', lang: 'en', exam: 'rrb-alp' }).stages).toEqual([]);
    const set = full({ kind: 'set', country: 'in', lang: 'en', set: 'ntpc-cbt-2-maths-set-1' });
    expect(set.related.flatMap((r) => r.links.map((l) => l.href))).toEqual(expect.arrayContaining(['/in/en/rrb-ntpc/cbt-2/practice/', '/in/en/rrb-ntpc/cbt-2/mock-1/']));
    expect(set.usefulFor.links.map((l) => l.name)).toEqual(['RRB NTPC']);
  });
});
