// Checks sitemap dates come from the content's own "last checked" date and are never in the future.
import { describe, expect, it } from 'vitest';
import { examById } from '../content/catalog.js';
import { lastmodFor } from './lastmod.js';

describe('lastmod', () => {
  it('uses the exam date for its guide and mocks', () => {
    const d = examById('in', 'ssc-gd').lastChecked;
    expect(lastmodFor({ kind: 'exam', country: 'in', exam: 'ssc-gd' }, '2999-01-01')).toBe(d);
    expect(lastmodFor({ kind: 'mock', country: 'in', exam: 'ssc-gd', mock: 1 }, '2999-01-01')).toBe(d);
  });

  it('falls back to the build date and never goes past it', () => {
    expect(lastmodFor({ kind: 'world' }, '2026-12-17')).toBe('2026-12-17');
    expect(lastmodFor({ kind: 'exam', country: 'in', exam: 'ssc-gd' }, '2000-01-01')).toBe('2000-01-01');
  });
});
