// Checks saving the study plan choice per exam, ignoring broken or unknown saved values, and never throwing on broken storage.
import { describe, expect, it } from 'vitest';
import { readPlanChoice, savePlanChoice } from './planStore.js';

const memory = () => { const m = {}; return { getItem: (k) => m[k] ?? null, setItem: (k, v) => { m[k] = v; }, m }; };

describe('planStore', () => {
  it('keeps one choice per exam', () => {
    const s = memory();
    savePlanChoice('rrb-ntpc', { days: 30, hours: 6 }, s);
    savePlanChoice('ssc-gd', { days: 90, hours: 2 }, s);
    expect(readPlanChoice('rrb-ntpc', s)).toEqual({ days: 30, hours: 6 });
    expect(readPlanChoice('ssc-gd', s)).toEqual({ days: 90, hours: 2 });
    expect(readPlanChoice('rrb-group-d', s)).toBeNull();
    expect(JSON.parse(s.m['readyprep.studyplan.v1'])['rrb-ntpc']).toEqual({ days: 30, hours: 6 });
  });
  it('ignores a saved value it does not offer', () => {
    const s = memory();
    s.setItem('readyprep.studyplan.v1', JSON.stringify({ 'ssc-gd': { days: 45, hours: 4 } }));
    expect(readPlanChoice('ssc-gd', s)).toBeNull();
  });
  it('survives broken storage', () => {
    const bad = { getItem: () => '{oops', setItem: () => { throw new Error('full'); } };
    expect(readPlanChoice('ssc-gd', bad)).toBeNull();
    expect(savePlanChoice('ssc-gd', { days: 30, hours: 2 }, bad)).toEqual({ days: 30, hours: 2 });
  });
});
