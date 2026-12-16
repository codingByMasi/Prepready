// Checks that seeded shuffles repeat for the same seed and keep every item.
import { describe, expect, it } from 'vitest';
import { seededShuffle } from './seeded.js';

describe('seededShuffle', () => {
  const list = Array.from({ length: 50 }, (_, i) => i);
  it('gives the same order for the same seed', () => {
    expect(seededShuffle(list, '2026-12-17')).toEqual(seededShuffle(list, '2026-12-17'));
  });
  it('gives a different order for another seed', () => {
    expect(seededShuffle(list, '2026-12-17')).not.toEqual(seededShuffle(list, '2026-12-18'));
  });
  it('keeps every item once and leaves the input alone', () => {
    const out = seededShuffle(list, 'x');
    expect(out.slice().sort((a, b) => a - b)).toEqual(list);
    expect(list[0]).toBe(0);
  });
});
