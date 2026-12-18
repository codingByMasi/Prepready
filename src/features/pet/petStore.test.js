// Checks that only the fastest run time is kept, per exam and per standard, and that broken storage never throws.
import { describe, expect, it } from 'vitest';
import { readBest, saveRun } from './petStore.js';

const memory = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m }; };

describe('petStore', () => {
  it('keeps the fastest time for each standard', () => {
    const s = memory();
    expect(saveRun('rrb-group-d', 'male', 270, s, 1)).toEqual({ best: 270, at: 1, isNew: true });
    expect(saveRun('rrb-group-d', 'male', 280, s, 2)).toEqual({ best: 270, at: 1, isNew: false });
    expect(saveRun('rrb-group-d', 'male', 250, s, 3)).toEqual({ best: 250, at: 3, isNew: true });
    saveRun('rrb-group-d', 'female', 330, s, 4);
    expect(readBest('rrb-group-d', s)).toEqual({ male: { best: 250, at: 3 }, female: { best: 330, at: 4 } });
    expect(readBest('ssc-gd', s)).toEqual({});
    expect(JSON.parse(s.m['readyprep.pet.v1'])['rrb-group-d'].male.best).toBe(250);
  });
  it('ignores saved values that cannot be a real time', () => {
    const s = memory();
    s.setItem('readyprep.pet.v1', JSON.stringify({ 'rrb-group-d': { male: { best: 'fast' }, female: { best: 5 } } }));
    expect(readBest('rrb-group-d', s)).toEqual({});
    expect(saveRun('rrb-group-d', 'male', 260, s, 9).isNew).toBe(true);
  });
  it('survives broken storage', () => {
    const bad = { getItem: () => '{oops', setItem: () => { throw new Error('full'); } };
    expect(readBest('rrb-group-d', bad)).toEqual({});
    expect(saveRun('rrb-group-d', 'female', 300, bad, 1)).toEqual({ best: 300, at: 1, isNew: true });
  });
});
