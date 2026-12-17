// Checks the marks sums against hand-worked answer key examples, including all right, all wrong, all blank and a fractional total.
import { describe, expect, it } from 'vitest';
import { marksFor, qualifyingMarks } from './marksFor.js';

const groupD = { questions: 100, marksPerQuestion: 1, negative: { num: 1, den: 3 } };
const sscGd = { questions: 80, marksPerQuestion: 2, negative: { num: 1, den: 4 } };

describe('marksFor', () => {
  it('cuts one third of a mark per wrong answer in RRB exams (fractional total)', () => {
    expect(marksFor(groupD, 70, 20, 10)).toEqual({ plus: 70, minus: 6.67, total: 63.33, max: 100, left: 10, attempted: 90, accuracy: 77.8 });
  });
  it('gives 2 marks and cuts 0.25 in SSC GD', () => {
    expect(marksFor(sscGd, '50', '12')).toMatchObject({ plus: 100, minus: 3, total: 97, max: 160, left: 18, accuracy: 80.6 });
  });
  it('handles a paper with every answer right', () => {
    expect(marksFor(groupD, 100, 0, 0)).toMatchObject({ total: 100, minus: 0, accuracy: 100, left: 0 });
    expect(marksFor(sscGd, 80, 0)).toMatchObject({ total: 160, accuracy: 100 });
  });
  it('handles a paper with every answer wrong', () => {
    expect(marksFor(groupD, 0, 100, 0)).toMatchObject({ total: -33.33, minus: 33.33, accuracy: 0 });
    expect(marksFor(sscGd, 0, 80)).toMatchObject({ total: -20, minus: 20, accuracy: 0 });
  });
  it('handles a blank paper: no marks and no accuracy', () => {
    expect(marksFor(groupD, 0, 0, 100)).toMatchObject({ total: 0, attempted: 0, accuracy: null, left: 100 });
    expect(marksFor(sscGd, '', '', '')).toMatchObject({ total: 0, accuracy: null, left: 80 });
  });
  it('checks that right, wrong and not attempted add up to the paper', () => {
    expect(marksFor(groupD, 60, 20, 10)).toEqual({ error: 'marksErrSum', sum: 90 });
    expect(marksFor(sscGd, 50, 40, 0).error).toBe('marksErrTooMany');
  });
  it('rejects negatives and decimals', () => {
    expect(marksFor(groupD, -1, 0).error).toBe('marksErrWhole');
    expect(marksFor(groupD, 2.5, 0).error).toBe('marksErrWhole');
    expect(marksFor(groupD, 2, 0, '1.5').error).toBe('marksErrWhole');
  });
});

describe('qualifyingMarks', () => {
  it('turns a percent into marks out of the full paper', () => {
    expect(qualifyingMarks(groupD, 40)).toBe(40);
    expect(qualifyingMarks(sscGd, 30)).toBe(48);
    expect(qualifyingMarks(sscGd, 25)).toBe(40);
  });
});
