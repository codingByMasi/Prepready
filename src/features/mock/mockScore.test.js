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
});
