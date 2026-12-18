// Checks the real study plan pages: every link of every plan (all days and hours, both languages) points to a page the build makes,
// mocks only where the exam has them, section counts from the exam pack, the RRB Group D order from its official topic map,
// English and Hindi plans with the same shape, the same plan every time, and an FAQ built from the plan's own numbers.
import { describe, expect, it } from 'vitest';
import { examById } from '../content/catalog.js';
import { studyPlansFor } from '../content/studyPlans.js';
import { weightageEntry } from '../content/weightage.js';
import { pick } from '../shared/i18n/i18n.js';
import { buildPlan, DAY_OPTIONS, DEFAULT_CHOICE, HOUR_OPTIONS } from '../features/studyPlan/buildPlan.js';
import { allRoutes } from './pageData.js';
import { mocksFor, pathFor } from './routes.js';
import { studyPlanData } from './studyPlanData.js';

const file = studyPlansFor('in');
const built = allRoutes();
const pages = new Set(built.map(pathFor));
const choices = DAY_OPTIONS.flatMap((days) => HOUR_OPTIONS.map((hours) => ({ days, hours })));
const hrefsOf = (plan, sections) => plan.rows.flatMap((r) => r.items.flatMap((x) => {
  if (x.type !== 'study') return x.href ? [x.href] : [];
  const item = x.item == null ? null : sections[x.s].items[x.item];
  return (item?.links || []).map((l) => l.href);
}));
const noLang = (href, lang) => href.replace(`/${lang}/`, '/');

describe('study plan pages', () => {
  it('has a dated file and the three launch exams, each with a page in both languages', () => {
    expect(file.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(file.exams.map((e) => e.exam)).toEqual(['rrb-group-d', 'rrb-ntpc', 'ssc-gd']);
    for (const { exam } of file.exams) for (const lang of ['en', 'hi']) expect(pages.has(`/in/${lang}/${exam}/study-plan/`)).toBe(true);
  });

  for (const entry of file.exams) {
    const e = examById('in', entry.exam);
    const d = { en: studyPlanData('in', entry.exam, 'en'), hi: studyPlanData('in', entry.exam, 'hi') };

    it(`${entry.exam}: the 90 day, 6 hour plan (and every other choice) links only to pages the build makes, in both languages`, () => {
      for (const lang of ['en', 'hi']) {
        const { plan } = d[lang];
        const big = buildPlan(plan, { days: 90, hours: 6 });
        const links = hrefsOf(big, plan.sections);
        expect(links.length).toBeGreaterThan(400);
        for (const href of links) expect(pages.has(href), href).toBe(true);
        for (const c of choices) for (const href of hrefsOf(buildPlan(plan, c), plan.sections)) expect(pages.has(href), href).toBe(true);
        // Every page the maker may ever show, even ones no plan reaches.
        for (const s of plan.sections) for (const x of s.items) for (const l of x.links || []) expect(pages.has(l.href), l.href).toBe(true);
        for (const href of links) expect(href.startsWith(`/in/${lang}/`), href).toBe(true);
      }
    });

    it(`${entry.exam}: same choice, same plan; one row per day`, () => {
      for (const c of choices) {
        const a = buildPlan(studyPlanData('in', entry.exam, 'en').plan, c);
        expect(JSON.stringify(a)).toBe(JSON.stringify(buildPlan(d.en.plan, c)));
        expect(a.rows.length).toBe(c.days);
      }
    });

    it(`${entry.exam}: a mock every 7 days in the last 30 days only, and only mocks that exist`, () => {
      const real = new Set(built.filter((r) => r.kind === 'mock' && r.exam === entry.exam && r.lang === 'en').map(pathFor));
      expect(d.en.plan.mocks.map((m) => m.n)).toEqual(mocksFor(e));
      for (const c of choices) {
        const rows = buildPlan(d.en.plan, c).rows.filter((r) => r.kind === 'mock');
        expect(rows.length).toBe(real.size ? 4 : 0);
        for (const r of rows) {
          expect(r.day).toBeGreaterThan(c.days - 30);
          expect(real.has(r.items[0].href), r.items[0].href).toBe(true);
        }
        for (let i = 1; i < rows.length; i += 1) expect(rows[i].day - rows[i - 1].day).toBe(7);
      }
    });

    it(`${entry.exam}: sections and the daily time split come from the exam pack's official counts, and the guide's numbers match`, () => {
      expect(d.en.plan.sections.map((s) => s.questions)).toEqual(e.sections.map((s) => s.questions));
      expect(d.hi.plan.sections.map((s) => s.name)).toEqual(e.sections.map((s) => pick(s.name, 'hi')));
      const total = e.sections.reduce((n, s) => n + s.questions, 0);
      for (const hours of HOUR_OPTIONS) {
        const split = buildPlan(d.en.plan, { days: 30, hours }).split;
        expect(split.reduce((n, s) => n + s.minutes, 0)).toBe(hours * 60);
        split.forEach((s, i) => expect(Math.abs(s.minutes - (hours * 60 * e.sections[i].questions) / total)).toBeLessThanOrEqual(5));
      }
      for (const [subject, n] of Object.entries(entry.counts)) expect(e.sections.find((s) => s.subject === subject).questions, subject).toBe(n);
      expect(Object.keys(entry.counts).sort()).toEqual(e.sections.map((s) => s.subject).sort());
      for (const lang of ['en', 'hi']) expect(entry.guide[lang].join(' ')).toContain(String(e.minutes));
    });

    it(`${entry.exam}: English and Hindi plans have the same pages in the same places, each page once`, () => {
      const shape = (x, lang) => x.plan.sections.map((s) => s.items.map((i) => (i.soon ? 'soon' : i.links.map((l) => noLang(l.href, lang)).join('|'))));
      expect(shape(d.hi, 'hi')).toEqual(shape(d.en, 'en'));
      const all = d.en.plan.sections.flatMap((s) => s.items.flatMap((i) => (i.links || []).map((l) => l.href)));
      expect(new Set(all).size).toBe(all.length);
    });

    it(`${entry.exam}: the FAQ is built from the plan's own numbers`, () => {
      for (const lang of ['en', 'hi']) {
        const [split, mock, days] = d[lang].faq;
        for (const s of d[lang].plan.sections) expect(split.a).toContain(`${s.name} ${s.questions}`);
        const p = buildPlan(d[lang].plan, DEFAULT_CHOICE);
        for (const day of p.mockDays) expect(mock.a).toContain(String(day));
        expect(days.a).toContain(String(buildPlan(d[lang].plan, { days: 30, hours: 2 }).covered));
      }
    });
  }

  it('RRB Group D follows its official topic map: syllabus order, and "coming soon" exactly for the topics with no page', () => {
    const map = weightageEntry('in', 'rrb-group-d');
    const d = studyPlanData('in', 'rrb-group-d', 'en');
    expect(d.topicMap).toBe(pick(map.source.name, 'en'));
    for (const s of d.plan.sections) {
      const subject = examById('in', 'rrb-group-d').sections.find((x) => pick(x.name, 'en') === s.name).subject;
      const topics = map.sections.find((x) => x.subject === subject).topics;
      expect(s.items.filter((x) => x.soon).map((x) => x.soon)).toEqual(topics.filter((x) => !x.links.length).map((x) => x.name.en));
    }
    const maths = d.plan.sections.find((s) => s.name === 'Mathematics').items;
    expect(maths[0].links[0].href).toBe('/in/en/practice/number-system-set-1/');
    expect(maths.findIndex((x) => x.soon === 'Decimals')).toBeLessThan(maths.findIndex((x) => x.links?.[0].href === '/in/en/notes/ratio-and-proportion/'));
  });

  it('SSC GD language days show one English and one Hindi page side by side', () => {
    const lang = studyPlanData('in', 'ssc-gd', 'en').plan.sections.find((s) => s.items.some((x) => x.choice));
    expect(lang.items.length).toBeGreaterThan(5);
    for (const x of lang.items) {
      expect(x.choice).toBe(true);
      expect(x.links.some((l) => /english/.test(l.href)) || x.links.some((l) => /hindi/.test(l.href))).toBe(true);
    }
    expect(lang.items[0].links.length).toBe(2);
  });
});
