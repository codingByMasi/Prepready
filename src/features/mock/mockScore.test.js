// Checks mock scoring with negative marking, by section and in total.
import { describe, expect, it } from 'vitest';
import { scoreMock } from './mockScore.js';

const sections = [
  { name: 'A', questions: [{ id: 'a1', answer: 0 }, { id: 'a2', answer: 1 }, { id: 'a3', answer: 2 }] },
  { name: 'B', questions: [{ id: 'b1', answer: 3 }, { id: 'b2', answer: 0 }] },
];

describe('scoreMock', () => {
  it('counts right, wrong and left with one-third negative marking', () => {
    const r = scoreMock(sections, { a1: 0, a2: 0, b1: 3 }, 1, 1 / 3);
    expect(r.rows[0]).toEqual({ name: 'A', right: 1, wrong: 1, left: 1, marks: 0.67, max: 3 });
    expect(r.rows[1]).toEqual({ name: 'B', right: 1, wrong: 0, left: 1, marks: 1, max: 2 });
    expect(r).toMatchObject({ right: 2, wrong: 1, left: 2, total: 1.67, max: 5 });
  });
  it('uses 2 marks and 0.25 cut for SSC GD style marking', () => {
    const r = scoreMock(sections, { a1: 1, a2: 1, a3: 2, b1: 0, b2: 0 }, 2, 0.25);
    expect(r.total).toBe(3 * 2 - 2 * 0.25);
    expect(r.max).toBe(10);
  });

  it('gives each section its own marks and cuts one fourth of that question\'s marks (IBPS PO style)', () => {
    const qs = (p, k) => Array.from({ length: k }, (_, i) => ({ id: `${p}${i}`, answer: 0 }));
    const ibps = [
      { name: 'English', questions: qs('e', 30), sectionMarks: 30, sectionQuestions: 30 },
      { name: 'Maths', questions: qs('m', 35), sectionMarks: 30, sectionQuestions: 35 },
      { name: 'Reasoning', questions: qs('r', 35), sectionMarks: 40, sectionQuestions: 35 },
    ];
    const all = Object.fromEntries(ibps.flatMap((s) => s.questions.map((q) => [q.id, 0])));
    const full = scoreMock(ibps, all, null, 0.25, true);
    expect(full.rows.map((r) => r.max)).toEqual([30, 30, 40]);
    expect(full.rows.map((r) => r.marks)).toEqual([30, 30, 40]);
    expect(full).toMatchObject({ total: 100, max: 100 });
    // Maths: 7 right (6 marks), 7 wrong (7 × 30/35 × 1/4 = 1.5 cut). Reasoning: 7 right (8 marks), 1 wrong (40/35 × 1/4 = 0.29 cut).
    const some = {};
    for (let i = 0; i < 7; i += 1) { some[`m${i}`] = 0; some[`m${i + 7}`] = 1; some[`r${i}`] = 0; }
    some.r7 = 2;
    const r = scoreMock(ibps, some, null, 0.25, true);
    expect(r.rows[0]).toEqual({ name: 'English', right: 0, wrong: 0, left: 30, marks: 0, max: 30 });
    expect(r.rows[1]).toEqual({ name: 'Maths', right: 7, wrong: 7, left: 21, marks: 4.5, max: 30 });
    expect(r.rows[2]).toMatchObject({ right: 7, wrong: 1, left: 27, marks: 7.71 });
    expect(r.total).toBe(12.21);
  });
  it('keeps a plain absolute cut when negOfQuestion is not set', () => {
    const a = scoreMock(sections, { a1: 1 }, 2, 0.5);
    expect(a.total).toBe(-0.5);
    expect(scoreMock(sections, { a1: 1 }, 2, 0.25, true).total).toBe(-0.5);
  });
});
