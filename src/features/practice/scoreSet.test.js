// Checks score counting and the result message bands.
import { describe, expect, it } from 'vitest';
import { percent, resultMessageKey, scoreSet } from './scoreSet.js';

const qs = [{ id: 'a', answer: 1 }, { id: 'b', answer: 0 }, { id: 'c', answer: 3 }];

describe('scoreSet', () => {
  it('counts answered and correct', () => {
    expect(scoreSet(qs, { a: 1, b: 2 })).toEqual({ answered: 2, correct: 1, total: 3, done: false });
    expect(scoreSet(qs, { a: 1, b: 0, c: 3 }).done).toBe(true);
  });
  it('rounds percent and picks messages', () => {
    expect(percent(2, 3)).toBe(67);
    expect(percent(0, 0)).toBe(0);
    expect(resultMessageKey(80)).toBe('resultGreat');
    expect(resultMessageKey(50)).toBe('resultOk');
    expect(resultMessageKey(49)).toBe('resultLow');
  });
});
