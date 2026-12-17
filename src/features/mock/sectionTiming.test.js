// Checks section-by-section timing: which mocks are timed per section, run times and the questions that can be opened.
import { describe, expect, it } from 'vitest';
import { clampTo, isTimed, openRange, runTime } from './sectionTiming.js';

const timed = { minutes: 60, sections: [{ minutes: 20 }, { minutes: 25 }, { minutes: 15 }] };
const plain = { minutes: 90, sections: [{}, {}] };
const flat = [{ si: 0 }, { si: 0 }, { si: 1 }, { si: 1 }, { si: 1 }, { si: 2 }];

describe('section timing', () => {
  it('knows which mocks are timed per section', () => {
    expect(isTimed(timed)).toBe(true);
    expect(isTimed(plain)).toBe(false);
    expect(isTimed({ minutes: 10, sections: [{ minutes: 5 }, {}] })).toBe(false);
    expect(isTimed({ minutes: 10, sections: [] })).toBe(false);
  });
  it('runs each timed section for its own minutes, a plain mock for its whole time', () => {
    expect(runTime(timed, 1)).toBe(25 * 60000);
    expect(runTime(plain, 0)).toBe(90 * 60000);
  });
  it('opens only the running section\'s questions', () => {
    expect(openRange(flat, null)).toEqual([0, 5]);
    expect(openRange(flat, 1)).toEqual([2, 4]);
    expect(openRange(flat, 2)).toEqual([5, 5]);
    expect(clampTo([2, 4], 0)).toBe(2);
    expect(clampTo([2, 4], 9)).toBe(4);
  });
});
