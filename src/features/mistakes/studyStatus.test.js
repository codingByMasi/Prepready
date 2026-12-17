// Study status for one day: the daily quiz run of days, revisions due today, and the mistakes and saved counts.
import { describe, expect, it } from 'vitest';
import { studyStatus } from './studyStatus.js';

const memory = (data = {}) => {
  const m = new Map(Object.entries(data).map(([k, v]) => [k, JSON.stringify(v)]));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)) };
};

describe('study status', () => {
  it('is all zero on a new phone', () => {
    expect(studyStatus('2026-12-17', memory())).toEqual({ streak: 0, due: 0, mistakes: 0, saved: 0 });
  });

  it('counts the run of days, what is due by today, and the lists', () => {
    const s = memory({
      'readyprep.daily.v1': { '2026-12-15': { best: 5, total: 10 }, '2026-12-16': { best: 7, total: 10 } },
      'readyprep.mistakes.v1': [
        { id: 'a', at: 3, box: 0, due: '2026-12-17' }, { id: 'b', at: 2, box: 1, due: '2026-12-10' }, { id: 'c', at: 1, box: 0, due: '2026-12-18' },
      ],
      'readyprep.saved.v1': [{ id: 'x', at: 1 }],
    });
    expect(studyStatus('2026-12-17', s)).toEqual({ streak: 2, due: 2, mistakes: 3, saved: 1 });
    expect(studyStatus('2026-12-19', s).streak).toBe(0);
  });
});
