// Checks the marks sums against hand-worked examples for each exam's marking.
import { describe, expect, it } from 'vitest';
import { marksFor } from './marksFor.js';

const groupD = { questions: 100, marksPerQuestion: 1, negValue: 1 / 3 };
const sscGd = { questions: 80, marksPerQuestion: 2, negValue: 0.25 };

describe('marksFor', () => {
  it('cuts one third of a mark per wrong answer in RRB exams', () => {
    expect(marksFor(groupD, 70, 20)).toEqual({ plus: 70, minus: 6.67, total: 63.33, max: 100, left: 10 });
  });
  it('gives 2 marks and cuts 0.25 in SSC GD', () => {
    expect(marksFor(sscGd, '50', '12')).toEqual({ plus: 100, minus: 3, total: 97, max: 160, left: 18 });
  });
  it('treats empty boxes as zero', () => {
    expect(marksFor(groupD, '', '').total).toBe(0);
  });
  it('rejects too many answers, negatives and decimals', () => {
    expect(marksFor(groupD, 90, 20).error).toBe('marksErrTooMany');
    expect(marksFor(groupD, -1, 0).error).toBe('marksErrWhole');
    expect(marksFor(groupD, 2.5, 0).error).toBe('marksErrWhole');
  });
});
