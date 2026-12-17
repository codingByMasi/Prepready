// Checks the eligibility rules file: official sources, sound numbers, and birth dates that match the age limits.
import { describe, expect, it } from 'vitest';
import { categories, eligibilityFor, qualifications } from './eligibility.js';
import { examById } from './catalog.js';
import { officialSource } from './officialSource.js';
import { addYears } from '../features/eligibility/dateMath.js';

const data = eligibilityFor('in');
const iso = /^\d{4}-\d{2}-\d{2}$/;
const both = (o) => o && typeof o.en === 'string' && o.en && typeof o.hi === 'string' && o.hi;
const digits = (s) => (s.match(/\d+/g) || []).sort().join(' ');

describe('eligibility rules for India', () => {
  it('has a check date and unique cycles for exams we cover', () => {
    expect(data.lastChecked).toMatch(iso);
    const ids = data.cycles.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const c of data.cycles) expect(examById('in', c.exam), c.id).toBeTruthy();
  });

  it.each(data.cycles.map((c) => [c.id, c]))('%s: source is an official https notice', (id, c) => {
    expect(c.notice.url.startsWith('https://')).toBe(true);
    expect(officialSource(c.notice.url)).toBe(true);
    expect(Number.isInteger(c.notice.year) && c.notice.year >= 2024).toBe(true);
    expect(c.notice.checked).toMatch(iso);
    expect(['confirmed', 'unconfirmed']).toContain(c.status);
    expect(c.ageDate).toMatch(iso);
  });

  it.each(data.cycles.map((c) => [c.id, c]))('%s: text in both languages with the same numbers', (id, c) => {
    const texts = [c.name, c.qualification.text, ...Object.values(c.refs), ...c.notes];
    for (const t of texts) {
      expect(both(t), id).toBeTruthy();
      expect(digits(t.hi), t.en).toBe(digits(t.en));
    }
  });

  const confirmed = data.cycles.filter((c) => c.status === 'confirmed');
  it.each(confirmed.map((c) => [c.id, c]))('%s: birth date range matches the age limits', (id, c) => {
    // Both notices print the range this way: 18 to 33 on 01.01.2026 means born 02.01.1993 to 01.01.2008.
    expect(c.dobTo).toBe(addYears(c.ageDate, -c.minAge));
    const dayAfter = (d) => new Date(Date.parse(`${d}T00:00:00Z`) + 864e5).toISOString().slice(0, 10);
    expect(c.dobFrom).toBe(dayAfter(addYears(c.ageDate, -c.maxAge)));
  });

  it.each(confirmed.map((c) => [c.id, c]))('%s: every category and qualification is known', (id, c) => {
    // esm and pwbd are null where this site has not read those relaxations yet; the checker then says "check the notice".
    for (const group of [c.relax, c.esm?.relax || {}, c.pwbd?.allowed ? c.pwbd.relax : {}]) {
      for (const [cat, years] of Object.entries(group)) {
        expect(categories).toContain(cat);
        expect(Number.isInteger(years) && years >= 0 && years <= 20).toBe(true);
      }
    }
    // A category left out of relax is one whose relaxation this site has not read; UR is always there (it never gets one).
    expect(c.relax.UR).toBe(0);
    expect(['max', 'unclear']).toContain(c.combine);
    for (const q of c.qualification.accept) expect(qualifications).toContain(q);
    expect(c.qualification.accept.length).toBeGreaterThan(0);
  });

  it('each exam with an age fact in its pack and an official notice is covered', () => {
    const covered = new Set(data.cycles.map((c) => c.exam));
    for (const id of ['ssc-cgl', 'ssc-mts', 'ssc-stenographer', 'delhi-police-constable', 'ibps-po', 'ibps-clerk', 'sbi-po', 'up-police-constable', 'up-police-si', 'upsc-cse-prelims']) expect(covered.has(id), id).toBe(true);
  });

  it('unconfirmed cycles carry no rules that could be mistaken for confirmed ones', () => {
    for (const c of data.cycles.filter((x) => x.status !== 'confirmed')) {
      expect(c.maxAge, c.id).toBeUndefined();
      expect(c.relax, c.id).toBeUndefined();
      expect(c.qualification.accept).toEqual([]);
    }
  });
});
