// Checks the title and description fitting rules used for every page.
import { describe, expect, it } from 'vitest';
import { capFirst, cut, fitDescription, fitTitle, joinList, textLength } from './seoFit.js';

describe('seo fit', () => {
  it('counts Hindi letters with their vowel signs once', () => {
    expect(textLength('abc')).toBe(3);
    expect(textLength('हिंदी')).toBe(2);
  });
  it('takes the first title that fits, adding the site name only when it still fits', () => {
    expect(fitTitle(['Short title'])).toEqual({ title: 'Short title', full: 'Short title | ExamTestify' });
    const long = 'x'.repeat(55);
    expect(fitTitle([long]).full).toBe(long);
    expect(fitTitle(['y'.repeat(70), 'z'.repeat(40)]).title).toBe('z'.repeat(40));
    expect(fitTitle(['a'.repeat(55), 'b'.repeat(20)])).toEqual({ title: 'a'.repeat(55), full: 'a'.repeat(55) });
    expect(fitTitle(['y'.repeat(70), 'w'.repeat(65)]).title).toBe('w'.repeat(65));
  });
  it('picks the first description of 120 to 160 characters', () => {
    const a = 'a '.repeat(100).trim();
    const b = 'b'.repeat(130);
    expect(fitDescription([a, b])).toBe(b);
  });
  it('keeps a whole shorter description, or cuts a long one at a word break', () => {
    expect(fitDescription(['c'.repeat(110), 'd '.repeat(100)])).toBe('c'.repeat(110));
    const cutOne = fitDescription(['short', 'word '.repeat(60)]);
    expect(textLength(cutOne)).toBeLessThanOrEqual(160);
    expect(cutOne.endsWith('word…')).toBe(true);
    expect(cut('abc def', 5)).toBe('abc…');
  });
  it('joins lists and capitalises', () => {
    expect(joinList(['A', 'B', 'C'], 'and')).toBe('A, B and C');
    expect(joinList(['A'], 'और')).toBe('A');
    expect(capFirst('time and work')).toBe('Time and work');
  });
});
