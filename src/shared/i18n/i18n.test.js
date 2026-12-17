// Checks that English and Hindi have the same keys, the same kinds of values and the same placeholders.
import { describe, expect, it } from 'vitest';
import { en } from './en.js';
import { hi } from './hi.js';
import { fill } from './i18n.js';

const holders = (v) => (JSON.stringify(v).match(/\{\w+\}/g) || []).sort();

describe('i18n', () => {
  it('has the same keys in both languages', () => {
    expect(Object.keys(hi).sort()).toEqual(Object.keys(en).sort());
  });
  it('has the same value kinds and placeholders', () => {
    for (const k of Object.keys(en)) {
      expect(Array.isArray(hi[k]), k).toBe(Array.isArray(en[k]));
      if (Array.isArray(en[k])) expect(hi[k].length, k).toBe(en[k].length);
      expect(holders(hi[k]), k).toEqual(holders(en[k]));
      expect(String(hi[k]).trim().length, k).toBeGreaterThan(0);
    }
  });
  it('fills placeholders', () => {
    expect(fill('{a} of {n}', { a: 2, n: 5 })).toBe('2 of 5');
    expect(fill('{x}', {})).toBe('{x}');
  });
});
