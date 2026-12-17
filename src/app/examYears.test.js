// Checks that every exam with a year in its title still cites that year's notice, and that the syllabus year matches its own source.
import { describe, expect, it } from 'vitest';
import { exams } from '../content/catalog.js';
import { examYear, examYears } from './examYears.js';

describe('exam years in titles', () => {
  it('lists only exams that exist and still cite the notice checked', () => {
    for (const [id, y] of Object.entries(examYears)) {
      const e = exams.find((x) => x.id === id);
      expect(e, id).toBeTruthy();
      expect(e.source.name, id).toContain(y.from);
      expect(y.from, id).toContain(String(y.year).slice(2));
      expect(examYear(e), id).toEqual({ year: y.year, syllabus: Boolean(y.syllabus) });
    }
  });
  it('marks the syllabus with the year only when the page has a syllabus from that year', () => {
    for (const [id, y] of Object.entries(examYears)) {
      if (!y.syllabus) continue;
      const e = exams.find((x) => x.id === id);
      expect((e.syllabus || []).length, id).toBeGreaterThan(0);
      if (e.syllabusSource) expect(e.syllabusSource.name, id).toMatch(new RegExp(`${y.year}|${y.from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
    }
  });
  it('gives no year to an exam that is not listed', () => {
    expect(examYear({ id: 'rrb-ntpc', source: { name: 'SATHEE' } })).toBeNull();
    expect(examYear({ id: 'ssc-gd', source: { name: 'another notice' } })).toBeNull();
  });
});
