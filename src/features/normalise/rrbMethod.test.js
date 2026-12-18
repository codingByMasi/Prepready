// Checks the RRB normalisation steps against hand-worked numbers: percentile, base shift, and formulas (a) and (b).
import { describe, expect, it } from 'vitest';
import { baseShift, basePoints, normalise, normalisedMarks, percentileIn, readMarks } from './rrbMethod.js';

describe('percentile in a shift (point 4)', () => {
  it('counts marks equal to or below yours, out of all who appeared', () => {
    expect(percentileIn([10, 20, 20, 30], 20)).toBe(75);
    expect(percentileIn([10, 20, 20, 30], 30)).toBe(100);
    expect(percentileIn([10, 20, 30], 10)).toBe(33.33333);
  });
});

describe('base shift', () => {
  it('picks the highest mean among shifts with at least 70% of the average count', () => {
    const r = baseShift([[10, 20, 30, 40], [50, 60, 70, 80], [90, 95]]);
    // Average count is 10/3 = 3.33333, 70% of it is 2.33; the third shift (2 present) is left out despite its high mean.
    expect(r.eligible).toEqual([true, true, false]);
    expect(r.base).toBe(1);
  });
  it('reports a tie instead of guessing', () => {
    expect(baseShift([[10, 30], [20, 20]]).tie).toBe(true);
  });
});

describe('normalised marks (point 9)', () => {
  const base = [40, 50, 60, 70, 80]; // base percentiles 20, 40, 60, 80, 100
  it('lists each base mark with its percentile', () => {
    expect(basePoints(base)).toEqual([{ x: 20, y: 40 }, { x: 40, y: 50 }, { x: 60, y: 60 }, { x: 80, y: 70 }, { x: 100, y: 80 }]);
  });
  it('uses the base marks when the percentile is in the base shift', () => {
    expect(normalisedMarks(60, base)).toMatchObject({ n: 60, rule: 'same' });
  });
  it('formula (a): between two base percentiles', () => {
    // X = 50: X1 = 40 (Y1 50), X2 = 60 (Y2 60): (60 − 50)/(60 − 40) × (50 − 40) + 50 = 55.
    expect(normalisedMarks(50, base)).toMatchObject({ n: 55, rule: 'a', x1: 40, x2: 60 });
  });
  it('formula (b): below the lowest base percentile', () => {
    // X = 10: X1 = 20 (Y1 40), X2 = 40 (Y2 50): 40 − (50 − 40)/(40 − 20) × (20 − 10) = 35.
    expect(normalisedMarks(10, base)).toMatchObject({ n: 35, rule: 'b', x1: 20, x2: 40 });
  });
  it('needs at least two different marks in the base shift', () => {
    expect(normalisedMarks(50, [60, 60]).error).toBe('normErrBase');
  });
});

describe('the whole method', () => {
  it('works through two shifts', () => {
    const r = normalise([[30, 40, 50, 60], [40, 50, 60, 70, 80]], 0, 50);
    expect(r.base).toBe(1);
    expect(r.x).toBe(75);
    // X = 75 lies between base 60 (Y 60) and 80 (Y 70): (70 − 60)/(80 − 60) × (75 − 60) + 60 = 67.5.
    expect(r.n).toBe(67.5);
  });
  it('checks the input', () => {
    expect(normalise([[30, 40], [50]], 0, 30).error).toBe('normErrShift');
    expect(normalise([[30, 40], [50, 60]], 0, 35).error).toBe('normErrMine');
    expect(readMarks('45, 52.5 61')).toEqual([45, 52.5, 61]);
    expect(readMarks('45, abc')).toBe(null);
    expect(readMarks('   ')).toBe(null);
  });
});
