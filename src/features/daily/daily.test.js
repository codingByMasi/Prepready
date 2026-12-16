// Checks the daily pick and the run of days in a row.
import { describe, expect, it } from 'vitest';
import { pickDaily } from './pickDaily.js';
import { saveDaily, streak } from './dailyStore.js';

const pool = Object.fromEntries(['maths', 'reasoning', 'science', 'awareness'].map((s) => [s, Array.from({ length: 20 }, (_, i) => ({ id: `${s}-${i}` }))]));

function memoryStore() {
  const m = {};
  return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; } };
}

describe('daily quiz', () => {
  it('picks 10 questions in the subject mix, the same for the same day', () => {
    const a = pickDaily(pool, '2026-12-17');
    expect(a).toHaveLength(10);
    expect(a.filter((q) => q.id.startsWith('maths'))).toHaveLength(3);
    expect(a.filter((q) => q.id.startsWith('science'))).toHaveLength(2);
    expect(pickDaily(pool, '2026-12-17')).toEqual(a);
    expect(pickDaily(pool, '2026-12-18')).not.toEqual(a);
  });
  it('keeps the best score and counts days in a row', () => {
    const store = memoryStore();
    saveDaily('2026-12-15', 6, 10, store);
    saveDaily('2026-12-16', 8, 10, store);
    const all = saveDaily('2026-12-16', 5, 10, store);
    expect(all['2026-12-16'].best).toBe(8);
    expect(streak(all, '2026-12-16')).toBe(2);
    expect(streak(all, '2026-12-17')).toBe(2);
    expect(streak(all, '2026-12-18')).toBe(0);
  });
});
