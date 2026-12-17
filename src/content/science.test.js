// Checks every science topic page: shape, both languages, sources, links, and that every answer is right and the only right one.
import { describe, expect, it } from 'vitest';
import { exams, setBySlug } from './catalog.js';
import { scienceAreas, scienceQuizSlug, scienceSyllabus, scienceTopics } from './science.js';
import { questionProblems } from './questionProblems.js';
import { officialHost } from './examDates.js';

const both = (o) => Boolean(o?.en?.length) && Boolean(o?.hi?.length);
const words = (paras) => paras.join(' ').split(/\s+/).filter(Boolean).length;

describe('science topics', () => {
  it('cover the six topics of the spec, in order', () => {
    expect(scienceTopics.filter((s) => s.country === 'in').map((s) => s.slug)).toEqual([
      'motion-and-force', 'light', 'electricity', 'acids-bases-and-salts', 'human-body-systems', 'environment',
    ]);
  });

  it('take the syllabus from an official notice', () => {
    for (const s of Object.values(scienceSyllabus)) {
      expect(officialHost(s.url), s.url).toBe(true);
      expect(s.no && s.para).toBeTruthy();
    }
  });

  const ids = new Set();
  for (const s of scienceTopics) {
    describe(s.slug, () => {
      it('has a valid shape and both languages', () => {
        expect(s.slug).toMatch(/^[a-z0-9-]+$/);
        expect(scienceAreas).toContain(s.area);
        expect(s.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        for (const f of ['name', 'summary', 'notes', 'facts']) expect(both(s[f]), f).toBe(true);
        expect(s.notes.hi.length).toBe(s.notes.en.length);
        expect(s.facts.hi.length).toBe(s.facts.en.length);
        expect(s.facts.en.length).toBeGreaterThanOrEqual(5);
        expect(s.questions).toHaveLength(10);
      });
      it('has about 600 words of notes', () => {
        expect(words(s.notes.en)).toBeGreaterThanOrEqual(540);
        expect(words(s.notes.en)).toBeLessThanOrEqual(700);
      });
      it('names free-to-reuse sources and real exams and sets', () => {
        expect(s.sources.length).toBeGreaterThan(0);
        for (const src of s.sources) {
          expect(src.url, src.name).toMatch(/^https:\/\/(openstax\.org|en\.wikipedia\.org)\//);
          expect(src.name).toMatch(/CC BY/);
        }
        for (const e of s.exams) expect(exams.some((x) => x.id === e && x.country === s.country), e).toBe(true);
        expect(s.related.length).toBeGreaterThan(0);
        for (const r of s.related) expect(setBySlug(s.country, r), r).toBeTruthy();
        expect(setBySlug(s.country, scienceQuizSlug(s.slug)), 'quiz id must not clash with a set').toBeFalsy();
      });
      for (const q of s.questions) {
        it(`${q.id} is complete and correct`, () => {
          expect(ids.has(q.id), 'unique id').toBe(false);
          ids.add(q.id);
          expect(questionProblems(q)).toEqual([]);
        });
      }
    });
  }
});
