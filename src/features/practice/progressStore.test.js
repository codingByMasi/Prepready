// Checks saving best and last scores, and that broken storage never throws.
import { describe, expect, it } from 'vitest';
import { isWeak, readSet, saveAttempt } from './progressStore.js';

const memory = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; } }; };

describe('progressStore', () => {
  it('keeps the best and the last score', () => {
    const s = memory();
    saveAttempt('in/a', 8, 15, s, 1);
    saveAttempt('in/a', 5, 15, s, 2);
    expect(readSet('in/a', s)).toEqual({ best: 8, last: 5, total: 15, attempts: 2, at: 2 });
  });
  it('marks weak sets below 60%', () => {
    expect(isWeak({ best: 8, total: 15 })).toBe(true);
    expect(isWeak({ best: 9, total: 15 })).toBe(false);
  });
  it('survives broken storage', () => {
    const bad = { getItem: () => '{oops', setItem: () => { throw new Error('full'); } };
    expect(readSet('x', bad)).toBeNull();
    expect(saveAttempt('x', 1, 2, bad).best).toBe(1);
  });
});
