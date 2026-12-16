// Checks the timer text and date helpers.
import { describe, expect, it } from 'vitest';
import { clock, dayBefore, localDay, round2 } from './timeText.js';

describe('timeText', () => {
  it('formats clocks', () => {
    expect(clock(0)).toBe('0:00');
    expect(clock(65)).toBe('1:05');
    expect(clock(5400)).toBe('1:30:00');
    expect(clock(-3)).toBe('0:00');
  });
  it('handles days', () => {
    expect(localDay(new Date(2026, 0, 5))).toBe('2026-01-05');
    expect(dayBefore('2026-03-01')).toBe('2026-02-28');
    expect(dayBefore('2025-01-01', 1)).toBe('2024-12-31');
  });
  it('rounds', () => {
    expect(round2(63.3333)).toBe(63.33);
    expect(round2(70)).toBe(70);
  });
});
