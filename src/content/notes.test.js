// Checks every maths and reasoning notes page: shape, both languages, sources, two-way set links, and every worked example's answer.
import { describe, expect, it } from 'vitest';
import { exams, setBySlug } from './catalog.js';
import { notesAreas, notesForSet, notesSyllabus, notesTopics } from './notes.js';
import { officialHost } from './examDates.js';
import { evaluate, givenNumbers, seriesNext, solve, turnTo, walk } from './notesSolvers.js';

const both = (o) => Boolean(o?.en?.length) && Boolean(o?.hi?.length);
const words = (paras) => paras.join(' ').split(/\s+/).filter(Boolean).length;
// Every number in a text, with thousands commas removed ("₹2,500" gives 2500).
const numbers = (text) => (String(text).replace(/(\d),(?=\d)/g, '$1').match(/\d+(?:\.\d+)?/g) || []).map(Number);
const sameNumbers = (en, hi, what) => expect(numbers(hi).sort((a, b) => a - b), what).toEqual(numbers(en).sort((a, b) => a - b));
const DIRS = {
  NE: ['north-east', 'उत्तर-पूर्व'], NW: ['north-west', 'उत्तर-पश्चिम'], SE: ['south-east', 'दक्षिण-पूर्व'], SW: ['south-west', 'दक्षिण-पश्चिम'],
  N: ['north', 'उत्तर'], E: ['east', 'पूर्व'], S: ['south', 'दक्षिण'], W: ['west', 'पश्चिम'],
};

describe('the checkers themselves', () => {
  it('follow BODMAS', () => {
    expect(evaluate('2 + 3 × 4')).toBe(14);
    expect(evaluate('24 ÷ 4 × 2')).toBe(12);
    expect(evaluate('20 − 5 + 3')).toBe(18);
    expect(evaluate('1/3 of 27')).toBe(9);
    expect(evaluate('50 − (20 − (8 + (6 − 2)))')).toBe(42);
    expect(() => evaluate('2 ^ 3')).toThrow();
  });
  it('find series rules, walks and turns', () => {
    expect(seriesNext({ terms: [2, 5, 10, 17], rule: { type: 'diffs', first: 3, step: 2 } })).toEqual({ fits: true, next: 26 });
    expect(seriesNext({ terms: [2, 5, 12], rule: { type: 'linear', mul: 2, add: 1 } }).fits).toBe(false);
    expect(walk({ face: 'N', legs: [['S', 10], ['L', 0], ['R', 0], ['R', 0], ['R', 4]] })).toMatchObject({ distance: 6, from: 'N', facing: 'S' });
    expect(walk({ face: 'E', legs: [['S', 6], ['L', 8]] })).toMatchObject({ distance: 10, from: 'NE', facing: 'N' });
    expect(turnTo({ face: 'S', turns: [180, 45] })).toBe('NE');
  });
});

describe('maths and reasoning notes', () => {
  it('cover the eight topics of the spec, in order', () => {
    expect(notesTopics.filter((s) => s.country === 'in').map((s) => s.slug)).toEqual([
      'percentage', 'ratio-and-proportion', 'simple-and-compound-interest', 'time-and-work',
      'speed-and-distance', 'simplification-bodmas', 'number-series', 'direction-sense',
    ]);
  });

  it('take the topic list from an official notice', () => {
    for (const s of Object.values(notesSyllabus)) {
      expect(officialHost(s.url), s.url).toBe(true);
      expect(s.no && s.para).toBeTruthy();
    }
  });

  const ids = new Set();
  for (const s of notesTopics) {
    describe(s.slug, () => {
      it('has a valid shape and both languages', () => {
        expect(s.slug).toMatch(/^[a-z0-9-]+$/);
        expect(notesAreas).toContain(s.area);
        expect(s.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        expect(typeof s.syllabusItem).toBe('string');
        for (const f of ['name', 'summary', 'notes', 'formulas']) expect(both(s[f]), f).toBe(true);
        expect(s.notes.hi.length).toBe(s.notes.en.length);
        s.notes.en.forEach((p, i) => sameNumbers(p, s.notes.hi[i], `notes paragraph ${i + 1}`));
        sameNumbers(s.summary.en, s.summary.hi, 'summary');
      });

      it('has about 500 words of notes', () => {
        expect(words(s.notes.en)).toBeGreaterThanOrEqual(400);
        expect(words(s.notes.en)).toBeLessThanOrEqual(650);
      });

      it('has a formula box with the same formulas in both languages', () => {
        expect(s.formulas.en.length).toBeGreaterThanOrEqual(2);
        expect(s.formulas.hi.length).toBe(s.formulas.en.length);
        s.formulas.en.forEach((f, i) => {
          const h = s.formulas.hi[i];
          expect(f.label && f.formula && h.label && h.formula, `formula ${i + 1}`).toBeTruthy();
          sameNumbers(f.label + ' ' + f.formula, h.label + ' ' + h.formula, `formula ${i + 1}`);
        });
      });

      it('names the official source, real exams and existing sets that link back', () => {
        expect(s.sources.length).toBeGreaterThan(0);
        for (const src of s.sources) expect(officialHost(src.url), src.url).toBe(true);
        expect(s.exams.length).toBeGreaterThan(0);
        for (const e of s.exams) expect(exams.some((x) => x.id === e && x.country === s.country), e).toBe(true);
        expect(s.related).toHaveLength(2);
        for (const r of s.related) {
          const set = setBySlug(s.country, r);
          expect(set, r).toBeTruthy();
          expect(notesForSet(s.country, r)?.slug, `${r} links back`).toBe(s.slug);
          for (const e of s.exams) expect(set.exams, `${r} covers ${e}`).toContain(e);
        }
      });

      it('has exactly 3 worked examples', () => expect(s.examples).toHaveLength(3));

      for (const ex of s.examples) {
        it(`${ex.id} is complete in both languages`, () => {
          expect(ids.has(ex.id), 'unique id').toBe(false);
          ids.add(ex.id);
          for (const f of ['question', 'steps', 'answer']) expect(both(ex[f]), f).toBe(true);
          expect(ex.steps.hi.length).toBe(ex.steps.en.length);
          sameNumbers(ex.question.en, ex.question.hi, 'question');
          ex.steps.en.forEach((st, i) => sameNumbers(st, ex.steps.hi[i], `step ${i + 1}`));
          sameNumbers(ex.answer.en, ex.answer.hi, 'answer');
        });

        it(`${ex.id} has the right answer, worked out again`, () => {
          const c = ex.check;
          const got = solve(c);
          if (c.kind === 'walk') {
            expect(got.distance).toBeCloseTo(c.answer.distance, 9);
            expect(got.from).toBe(c.answer.from);
          } else if (c.kind === 'turns') {
            expect(got).toBe(c.answer);
          } else {
            expect(got).not.toBeNull();
            expect(got).toBeCloseTo(c.answer, 9);
          }
          // The question shows the numbers the check uses; an expression appears exactly as checked.
          const q = numbers(ex.question.en);
          for (const n of givenNumbers(c)) expect(q, `${n} in the question`).toContain(n);
          if (c.kind === 'expr') expect(ex.question.en).toContain(c.expr);
          // The answer text says the same answer in both languages.
          const num = typeof c.answer === 'number' ? c.answer : c.answer.distance;
          if (num !== undefined) for (const l of ['en', 'hi']) expect(numbers(ex.answer[l]), l).toContain(num);
          const dir = typeof c.answer === 'string' ? c.answer : c.answer.from;
          if (dir) {
            expect(ex.answer.en.toLowerCase()).toContain(DIRS[dir][0]);
            expect(ex.answer.hi).toContain(DIRS[dir][1]);
          }
        });
      }
    });
  }
});
