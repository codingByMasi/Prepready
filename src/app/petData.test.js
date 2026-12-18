// Checks the PET pages' data: the numbers equal CEN 09/2025 para 14.2 as stored in the standards file, the wording says the same numbers,
// the facts keep the same numbers in both languages, the PET dates come from an official source, and every link is a real page.
import { describe, expect, it } from 'vitest';
import { standardsFor } from '../content/standards.js';
import { datesFor } from '../content/examDates.js';
import { officialSource } from '../content/officialSource.js';
import { makeT } from '../shared/i18n/i18n.js';
import { allRoutes, dataFor } from './pageData.js';
import { pathFor } from './routes.js';
import { pageSeo } from './pageSeo.js';
import { textLength } from './seoFit.js';
import { petDate, petLink, petRoutes } from './petData.js';

const NOTICE = 'https://www.rrbcdg.gov.in/uploads/2025/09-LVL1/092025-CEN.pdf';
const entry = standardsFor('in').entries.find((e) => e.id === 'rrb-group-d-cen-09-2025');
const nums = (s) => (s.match(/\d+(?:[.:]\d+)?/g) || []).join(' ');
const pages = new Set(allRoutes().map(pathFor));
const at = (kind, lang) => ({ kind, country: 'in', lang, exam: 'rrb-group-d' });

describe('RRB Group D PET content', () => {
  it('stores the CEN 09/2025 para 14.2 numbers, with the notice as source', () => {
    expect(entry.source.url).toBe(NOTICE);
    expect(entry.pet.para).toBe('14.2');
    expect(entry.pet.male).toEqual({ carry: { kg: 35, metres: 100, seconds: 120 }, run: { metres: 1000, seconds: 255 } });
    expect(entry.pet.female).toEqual({ carry: { kg: 20, metres: 100, seconds: 120 }, run: { metres: 1000, seconds: 340 } });
  });
  it('keeps the notice wording in step with the numbers, and the old one-line text too', () => {
    const w = entry.pet.wording;
    expect(w.male[0]).toContain('35 Kg of weight for a distance of 100 meters in 2 minutes in one chance');
    expect(w.male[1]).toContain('1000 meters in 4 minutes and 15 seconds in one chance');
    expect(w.female[0]).toContain('20 Kg of weight for a distance of 100 meters in 2 minutes in one chance');
    expect(w.female[1]).toContain('1000 meters in 5 minutes and 40 seconds in one chance');
    expect(w.qualifying).toContain('qualifying in nature');
    expect(entry.tests.male.en).toContain('35 kg for 100 m in 2 minutes, and run 1000 m in 4 minutes 15 seconds');
    expect(entry.tests.female.en).toContain('20 kg for 100 m in 2 minutes, and run 1000 m in 5 minutes 40 seconds');
  });
  it('has every fact in both languages with the same numbers', () => {
    for (const f of [...entry.pet.facts, entry.pet.after]) {
      expect(f.en.length && f.hi.length).toBeTruthy();
      expect(nums(f.hi), f.en).toBe(nums(f.en));
      expect(f.para).toMatch(/^14\.\d$/);
    }
    expect(entry.pet.facts.map((f) => f.id)).toEqual(['order', 'sandbag', 'called', 'transgender', 'exempt', 'pregnancy', 'fitness']);
  });
  it('takes the PET dates from an official row of the current cycle, not announced yet', () => {
    const cycle = datesFor('in').exams.find((x) => x.exam === 'rrb-group-d').cycles.find((c) => c.current);
    const row = cycle.rows.find((r) => r.stage === 'physical');
    expect(row.status).toBe('notAnnounced');
    expect(officialSource(row.source)).toBe(true);
    for (const lang of ['en', 'hi']) {
      const d = dataFor(at('pet', lang));
      expect(d.dates).toEqual({ confirmed: false, value: row.value[lang], source: NOTICE, checked: datesFor('in').lastChecked });
    }
  });
});

describe('RRB Group D PET pages', () => {
  it('lists the guide and the checker in both languages', () => {
    expect(petRoutes('in', 'en').map(pathFor)).toEqual(['/in/en/rrb-group-d/pet/', '/in/en/rrb-group-d/pet/checker/']);
    for (const p of ['/in/en/rrb-group-d/pet/', '/in/hi/rrb-group-d/pet/', '/in/en/rrb-group-d/pet/checker/', '/in/hi/rrb-group-d/pet/checker/']) expect(pages.has(p), p).toBe(true);
    expect(petLink('in', 'rrb-group-d', 'hi')).toBe('/in/hi/rrb-group-d/pet/');
    expect(petLink('in', 'rrb-ntpc', 'en')).toBeNull();
    expect(dataFor({ ...at('pet', 'en'), exam: 'ssc-cgl' })).toBeNull();
    expect(petDate(at('pet', 'en'))).toBe('2026-12-18');
  });
  it.each(['en', 'hi'])('gives page data equal to the standards file, real links and fitting SEO (%s)', (lang) => {
    const t = makeT(lang);
    for (const kind of ['pet', 'petChecker']) {
      const r = at(kind, lang);
      const d = dataFor(r);
      expect(d.std).toEqual({ male: entry.pet.male, female: entry.pet.female });
      expect(d.source.url).toBe(NOTICE);
      for (const href of Object.values(d.links).filter(Boolean)) expect(pages.has(href.split('#')[0]), href).toBe(true);
      expect(d.links.standards).toBe(`/in/${lang}/physical-standards/#rrb-group-d-cen-09-2025`);
      const seo = pageSeo(r, d, d.seo);
      expect(textLength(seo.title)).toBeLessThanOrEqual(60);
      expect(textLength(seo.description)).toBeGreaterThanOrEqual(120);
      expect(textLength(seo.description)).toBeLessThanOrEqual(160);
      expect(seo.title).toContain('RRB Group D');
      expect(d.faq.length).toBeGreaterThanOrEqual(2);
      for (const f of d.faq) expect(f.q.length && f.a.length).toBeTruthy();
    }
    const guide = dataFor(at('pet', lang));
    expect(pageSeo(at('pet', lang), guide, guide.seo).title).toContain('PET 2026');
    // The FAQ answers come from the same numbers.
    const what = guide.faq[0].a;
    for (const x of ['35', '20', '100', '1000', '15', '40']) expect(what).toContain(x);
    expect(what).toContain(t('petMinSec', { m: 4, s: 15 }));
    expect(what).toContain(t('petMinSec', { m: 5, s: 40 }));
  });
  it('is linked from the Group D guide, study plan and exam dates data', () => {
    for (const lang of ['en', 'hi']) {
      expect(dataFor({ kind: 'exam', country: 'in', lang, exam: 'rrb-group-d' }).exam.nextSteps[0].path).toBe('rrb-group-d/pet/');
      expect(dataFor({ kind: 'studyPlan', country: 'in', lang, exam: 'rrb-group-d' }).pet).toBe(`/in/${lang}/rrb-group-d/pet/`);
      expect(dataFor({ kind: 'studyPlan', country: 'in', lang, exam: 'rrb-ntpc' }).pet).toBeNull();
      expect(dataFor({ kind: 'dates', country: 'in', lang }).exams.find((e) => e.id === 'rrb-group-d').pet).toBe(`/in/${lang}/rrb-group-d/pet/`);
      expect(dataFor({ kind: 'country', country: 'in', lang }).pet).toEqual([
        { exam: 'rrb-group-d', name: 'RRB Group D', href: `/in/${lang}/rrb-group-d/pet/checker/`, limits: { male: 255, female: 340 } },
      ]);
    }
  });
});
