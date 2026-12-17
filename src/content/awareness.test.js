// Checks every general awareness notes page: shape, both languages, sources, quiz questions, and two-way set links.
import { describe, expect, it } from 'vitest';
import { exams, sets, setBySlug } from './catalog.js';
import { awarenessForSet, awarenessQuizSlug, awarenessSyllabus, awarenessTopics } from './awareness.js';
import { notesAreas, notesTopics } from './notes.js';
import { questionProblems, numbersIn } from './questionProblems.js';
import { officialHost } from './examDates.js';

const both = (o) => Boolean(o?.en?.length) && Boolean(o?.hi?.length);
const words = (paras) => paras.join(' ').split(/\s+/).filter(Boolean).length;
const sameNumbers = (en, hi, what) => expect(numbersIn(hi), what).toEqual(numbersIn(en));
// Official government pages, NCERT, the RBI and SEBI, or Wikipedia when no official page could be read.
const SOURCE = /^https:\/\/([a-z0-9-]+\.)*(gov\.in|nic\.in|rbi\.org\.in|wikipedia\.org)\//;

describe('general awareness notes', () => {
  it('cover the eight topics of the spec, then computer basics, in order', () => {
    expect(awarenessTopics.filter((s) => s.country === 'in').map((s) => s.slug)).toEqual([
      'indian-constitution', 'indian-history-milestones', 'indian-geography', 'economy-basics',
      'indian-railways', 'sports-and-awards', 'national-symbols-and-days', 'science-and-technology-in-india',
      'computer-basics',
    ]);
  });

  it('take the syllabus from official notices', () => {
    for (const list of Object.values(awarenessSyllabus)) {
      for (const n of list) {
        expect(officialHost(n.url), n.url).toBe(true);
        expect(n.no && n.para).toBeTruthy();
        expect(exams.some((e) => e.id === n.exam), n.exam).toBe(true);
      }
    }
  });

  it('never share a slug with a maths or reasoning notes page', () => {
    const maths = new Set(notesTopics.map((s) => `${s.country}/${s.slug}`));
    for (const s of awarenessTopics) expect(maths.has(`${s.country}/${s.slug}`), s.slug).toBe(false);
  });

  const ids = new Set();
  for (const s of awarenessTopics) {
    describe(s.slug, () => {
      it('has a valid shape and both languages', () => {
        expect(s.slug).toMatch(/^[a-z0-9-]+$/);
        expect(s.area).toBe('awareness');
        expect(notesAreas).toContain(s.area);
        expect(s.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        for (const f of ['name', 'summary', 'notes', 'facts', 'syllabusItem']) expect(both(s[f]), f).toBe(true);
        expect(s.notes.hi.length).toBe(s.notes.en.length);
        s.notes.en.forEach((p, i) => sameNumbers(p, s.notes.hi[i], `notes paragraph ${i + 1}`));
        sameNumbers(s.summary.en, s.summary.hi, 'summary');
      });

      it('has about 500 words of notes', () => {
        expect(words(s.notes.en)).toBeGreaterThanOrEqual(400);
        expect(words(s.notes.en)).toBeLessThanOrEqual(650);
      });

      it('has a quick facts box with the same facts in both languages', () => {
        expect(s.facts.en.length).toBeGreaterThanOrEqual(5);
        expect(s.facts.hi.length).toBe(s.facts.en.length);
        s.facts.en.forEach((f, i) => sameNumbers(f, s.facts.hi[i], `fact ${i + 1}`));
      });

      it('names its sources, real exams and existing sets that link back', () => {
        expect(s.sources.length).toBeGreaterThan(0);
        for (const src of s.sources) expect(src.url, src.name).toMatch(SOURCE);
        expect(s.exams.length).toBeGreaterThan(0);
        for (const e of s.exams) expect(exams.some((x) => x.id === e && x.country === s.country), e).toBe(true);
        for (const r of s.related) {
          const set = setBySlug(s.country, r);
          expect(set, r).toBeTruthy();
          expect(set.subject, r).toBe('awareness');
          expect(awarenessForSet(s.country, r)?.slug, `${r} links back`).toBe(s.slug);
        }
      });

      it('has a quiz id that never clashes with a set', () => {
        expect(awarenessQuizSlug(s.slug)).toMatch(/^notes-/);
        expect(setBySlug(s.country, awarenessQuizSlug(s.slug))).toBeFalsy();
        expect(sets.some((x) => x.slug === awarenessQuizSlug(s.slug))).toBe(false);
      });

      it('has exactly 15 questions', () => expect(s.questions).toHaveLength(15));

      for (const q of s.questions) {
        it(`${q.id} is complete, with one right answer among 4 different options`, () => {
          expect(ids.has(q.id), 'unique id').toBe(false);
          ids.add(q.id);
          expect(q.id).toMatch(/^ga-[a-z]{3}-\d{2}$/);
          expect(questionProblems(q)).toEqual([]);
          expect(q.options.en).toHaveLength(4);
          expect(q.options.hi).toHaveLength(q.options.en.length);
          expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4).toBe(true);
          expect(q.checkedBy).toBe('hand');
          expect(q.checkNote.length, 'check note names the page read').toBeGreaterThan(30);
          expect(q.checkNote).toMatch(/read \d{1,2} [A-Z][a-z]{2} \d{4}/);
          sameNumbers(q.explain.en, q.explain.hi, 'explanation');
        });
      }
    });
  }
});
