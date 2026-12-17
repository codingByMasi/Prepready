// Checks every practice set: shape, both languages, and that every answer is right and the only right one.
import { describe, expect, it } from 'vitest';
import { exams, sets } from './catalog.js';
import { optionMatches, optionNumber, shift, rev, pos, opp } from './checkHelpers.js';
import { questionProblems } from './questionProblems.js';

const both = (o, label) => {
  expect(typeof o?.en, `${label} en`).toBe(typeof o?.hi);
  expect(o?.en && o.en.length > 0, `${label} en`).toBe(true);
  expect(o?.hi && o.hi.length > 0, `${label} hi`).toBe(true);
};

describe('check helpers', () => {
  it('work', () => {
    expect(shift('XYZ', 2)).toBe('ZAB');
    expect(shift('CAT', -1)).toBe('BZS');
    expect(rev('ROAD')).toBe('DAOR');
    expect(pos('Z')).toBe(26);
    expect(opp('CAR')).toBe('XZI');
    expect(optionNumber('₹ 1,250')).toBe(1250);
    expect(optionMatches('33.33%', 100 / 3)).toBe(true);
    expect(optionMatches('EPH', 'eph')).toBe(true);
  });
});

describe('practice sets', () => {
  it('exist', () => expect(sets.length).toBeGreaterThan(0));
  const ids = new Set();
  const slugs = new Set();
  for (const set of sets) {
    describe(set.slug, () => {
      it('has a valid shape', () => {
        expect(slugs.has(set.slug)).toBe(false);
        slugs.add(set.slug);
        expect(set.slug).toMatch(/^[a-z0-9-]+$/);
        expect(['maths', 'reasoning', 'science', 'awareness', 'english', 'hindi', 'pedagogy']).toContain(set.subject);
        expect(['easy', 'medium', 'hard']).toContain(set.level);
        expect(set.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        both(set.title, 'title');
        both(set.topicName, 'topicName');
        both(set.intro, 'intro');
        expect(set.intro.en.length).toBe(set.intro.hi.length);
        for (const e of set.exams) expect(exams.some((x) => x.id === e && x.country === set.country), e).toBe(true);
        // A pedagogy set is one full CTET section of 30 questions (docs/09-decisions.md); every other set has 10 to 20.
        if (set.subject === 'pedagogy') expect(set.questions.length).toBe(30);
        else {
          expect(set.questions.length).toBeGreaterThanOrEqual(10);
          expect(set.questions.length).toBeLessThanOrEqual(20);
        }
      });
      for (const q of set.questions) {
        it(`${q.id} is complete and correct`, () => {
          expect(ids.has(q.id), 'unique id').toBe(false);
          ids.add(q.id);
          expect(questionProblems(q)).toEqual([]);
        });
      }
    });
  }
});
