// Checks every practice set: shape, both languages, and that every answer is right and the only right one.
import { describe, expect, it } from 'vitest';
import { exams, sets } from './catalog.js';
import { optionMatches, optionNumber, runCheck, shift, rev, pos, opp } from './checkHelpers.js';

const numbers = (s) => (String(s).replace(/,/g, '').match(/\d+(\.\d+)?/g) || []).map(Number).sort((a, b) => a - b);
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
        expect(['maths', 'reasoning', 'science', 'awareness', 'english', 'hindi']).toContain(set.subject);
        expect(['easy', 'medium', 'hard']).toContain(set.level);
        expect(set.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        both(set.title, 'title');
        both(set.topicName, 'topicName');
        both(set.intro, 'intro');
        expect(set.intro.en.length).toBe(set.intro.hi.length);
        for (const e of set.exams) expect(exams.some((x) => x.id === e && x.country === set.country), e).toBe(true);
        expect(set.questions.length).toBeGreaterThanOrEqual(10);
        expect(set.questions.length).toBeLessThanOrEqual(20);
      });
      for (const q of set.questions) {
        it(`${q.id} is complete and correct`, () => {
          expect(ids.has(q.id), 'unique id').toBe(false);
          ids.add(q.id);
          both(q.q, 'question');
          both(q.explain, 'explain');
          for (const l of ['en', 'hi']) {
            expect(q.options[l]).toHaveLength(4);
            expect(new Set(q.options[l].map((o) => o.trim())).size, `${l} options distinct`).toBe(4);
          }
          q.options.en.forEach((o, i) => expect(numbers(q.options.hi[i]), `option ${i} numbers match`).toEqual(numbers(o)));
          expect(numbers(q.q.hi), 'question numbers match').toEqual(numbers(q.q.en));
          expect([0, 1, 2, 3]).toContain(q.answer);
          if (q.checkedBy === 'hand') {
            expect(q.checkNote, 'hand-checked questions need a note').toBeTruthy();
            return;
          }
          expect(q.check, 'every question needs a check').toBeTruthy();
          const value = runCheck(q.check);
          expect(optionMatches(q.options.en[q.answer], value), `answer should be ${value}`).toBe(true);
          q.options.en.forEach((o, i) => { if (i !== q.answer) expect(optionMatches(o, value), `option ${i} is also right`).toBe(false); });
        });
      }
    });
  }
});
