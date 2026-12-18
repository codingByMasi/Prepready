// Checks every current affairs item: shape, both languages, a PIB source link, sound questions and unique ids.
import { describe, expect, it } from 'vitest';
import { caCategories, caItems, caMonths, latestQuestions } from './currentAffairs.js';
import { numbersIn, questionProblems } from './questionProblems.js';
import { caItemProblems } from './caItemProblems.js';

describe('current affairs content', () => {
  it('has at least one month, each named by its file and holding only its own dates', () => {
    expect(caMonths.length).toBeGreaterThan(0);
    for (const m of caMonths) {
      expect(m.month).toMatch(/^\d{4}-\d{2}$/);
      for (const item of m.items) expect(item.date.startsWith(m.month), item.id).toBe(true);
    }
  });

  it('never uses an item id or question id twice', () => {
    const ids = caItems.flatMap((i) => [i.id, ...i.questions.map((q) => q.id)]);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has enough items and questions for a daily quiz', () => {
    expect(caItems.length).toBeGreaterThanOrEqual(10);
    expect(latestQuestions('in').length).toBeGreaterThanOrEqual(30);
    expect(latestQuestions('us')).toEqual([]);
  });

  for (const item of caItems) {
    describe(item.id, () => {
      it('has a valid shape, both languages and a PIB source', () => {
        expect(caItemProblems(item)).toEqual([]);
        expect(caCategories).toContain(item.category);
      });

      it('uses the same numbers in English and Hindi', () => {
        for (const f of ['title', 'summary']) expect(numbersIn(item[f].hi), f).toEqual(numbersIn(item[f].en));
        item.questions.forEach((q, i) => expect(numbersIn(q.explanation.hi), `question ${i + 1} explanation`).toEqual(numbersIn(q.explanation.en)));
      });

      it('has sound questions with the answer among four options', () => {
        for (const q of item.questions) {
          const problems = questionProblems({ q: q.question, options: q.options, answer: q.answer, explain: q.explanation, checkedBy: 'hand', checkNote: item.source.url });
          expect(problems, q.id).toEqual([]);
        }
      });
    });
  }
});

describe('the item checker', () => {
  const good = caItems[0];
  const broken = (change) => caItemProblems({ ...good, ...change });
  it('catches missing Hindi', () => {
    expect(broken({ title: { en: 'X' } })).toContain('title needs English and Hindi');
  });
  it('catches a source that is not a PIB release page', () => {
    expect(broken({ source: { name: 'PIB', url: 'https://example.com/PressReleasePage.aspx?PRID=1' } }).length).toBeGreaterThan(0);
    expect(broken({ source: { name: 'PIB' } }).length).toBeGreaterThan(0);
  });
  it('catches a bad answer index and an answer outside the options', () => {
    const q = good.questions[0];
    expect(broken({ questions: [{ ...q, answer: 4 }] }).length).toBeGreaterThan(0);
    expect(broken({ questions: [{ ...q, options: { en: q.options.en.slice(0, 2), hi: q.options.hi.slice(0, 2) }, answer: 3 }] }).length).toBeGreaterThan(0);
  });
  it('catches a missing question and a bad date', () => {
    expect(broken({ questions: [] }).length).toBeGreaterThan(0);
    expect(broken({ date: '2026-13-40' }).length).toBeGreaterThan(0);
  });
});
