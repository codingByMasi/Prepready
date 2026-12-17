// Checks the current affairs pages' data: addresses, page list, unique titles, breadcrumbs, quiz shapes and which exam guides link to the hub.
import { describe, expect, it } from 'vitest';
import { pathFor } from './routes.js';
import { allRoutes, dataFor } from './pageData.js';
import { caForExam, monthName } from './currentAffairsData.js';
import { caItems, caMonths } from '../content/currentAffairs.js';
import { examById, examsIn } from '../content/catalog.js';
import { crumbsLd } from '../shared/lib/head.js';
import { pickCaDaily } from '../features/currentAffairs/CaDailyQuiz.jsx';

const caKinds = ['caHub', 'caMonth', 'caQuiz', 'caDaily'];
const caPages = allRoutes().filter((r) => caKinds.includes(r.kind));

describe('current affairs pages', () => {
  it('build their addresses', () => {
    expect(pathFor({ kind: 'caHub', country: 'in', lang: 'hi' })).toBe('/in/hi/current-affairs/');
    expect(pathFor({ kind: 'caDaily', country: 'in', lang: 'en' })).toBe('/in/en/current-affairs/daily-quiz/');
    expect(pathFor({ kind: 'caMonth', country: 'in', lang: 'en', month: '2026-12' })).toBe('/in/en/current-affairs/2026-12/');
    expect(pathFor({ kind: 'caQuiz', country: 'in', lang: 'hi', month: '2026-12' })).toBe('/in/hi/current-affairs/2026-12/quiz/');
  });

  it('list a hub, a daily quiz, and a notes page and a quiz for every month, in both languages', () => {
    expect(caPages).toHaveLength(2 * (2 + 2 * caMonths.length));
  });

  it('have a unique title and description, with breadcrumbs that end at the page itself', () => {
    const seen = new Set();
    for (const r of caPages) {
      const d = dataFor(r);
      expect(d, pathFor(r)).toBeTruthy();
      for (const v of [d.seo.title, d.seo.description]) {
        expect(seen.has(v), v).toBe(false);
        seen.add(v);
      }
      expect(d.seo.crumbs.at(-1).path).toBe(pathFor(r));
      expect(d.seo.crumbs[0].path).toBe(`/${r.country}/${r.lang}/`);
    }
  });

  it('use the SEO title pattern for monthly quizzes', () => {
    expect(dataFor({ kind: 'caQuiz', country: 'in', lang: 'en', month: '2026-12' }).seo.title).toBe('Current affairs December 2026 quiz in Hindi and English');
    expect(monthName('2026-11', 'hi')).toBe('नवंबर 2026');
  });

  it('do not exist for an unknown month or a country without PIB news', () => {
    expect(dataFor({ kind: 'caMonth', country: 'in', lang: 'en', month: '1999-01' })).toBeNull();
    expect(dataFor({ kind: 'caHub', country: 'us', lang: 'en' })).toBeNull();
  });

  it('put every question of the month in its quiz, with its PIB source', () => {
    for (const m of caMonths) {
      const d = dataFor({ kind: 'caQuiz', country: 'in', lang: 'hi', month: m.month });
      expect(d.set.questions).toHaveLength(m.items.reduce((n, i) => n + i.questions.length, 0));
      for (const q of d.set.questions) expect(q.src).toMatch(/^https:\/\/(www\.)?pib\.gov\.in\//);
    }
  });

  it('pick the same 10 daily questions for the same date, and other ones on another date', () => {
    const { pool } = dataFor({ kind: 'caDaily', country: 'in', lang: 'en' });
    const a = pickCaDaily(pool, '2026-12-18');
    expect(a).toHaveLength(10);
    expect(new Set(a.map((q) => q.id)).size).toBe(10);
    expect(pickCaDaily(pool, '2026-12-18')).toEqual(a);
    expect(pickCaDaily(pool, '2026-12-19').map((q) => q.id)).not.toEqual(a.map((q) => q.id));
    const newest = new Set(caItems.slice(0, 20).flatMap((i) => i.questions.map((q) => q.id)));
    expect(pool.some((q) => newest.has(q.id))).toBe(true);
  });

  it('write breadcrumbs as BreadcrumbList data that cannot close its tag', () => {
    const html = crumbsLd([{ name: 'Home', path: '/in/en/' }, { name: '</script>', path: '/in/en/current-affairs/' }]);
    expect(html).toContain('"@type":"BreadcrumbList"');
    expect(html).toContain('"position":2');
    expect(html.match(/<\/script>/g)).toHaveLength(1);
  });

  it('are linked from exam guides whose syllabus or sections name general awareness or current affairs, and only those', () => {
    expect(caForExam(examById('in', 'ssc-gd'))).toBe(true);
    expect(caForExam(examById('in', 'ctet'))).toBe(false);
    const linked = examsIn('in').filter((e) => dataFor({ kind: 'exam', country: 'in', lang: 'en', exam: e.id }).ca);
    expect(linked.length).toBeGreaterThan(20);
  });
});
