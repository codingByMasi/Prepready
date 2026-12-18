// Checks the exam dates file: known exams, known stages, official sources only, and the same dates in both languages.
import { describe, expect, it } from 'vitest';
import { datesFor, officialHost, stageOrder, statuses } from './examDates.js';
import { examById } from './catalog.js';
import { officialSource } from './officialSource.js';

const nums = (s) => (s.match(/\d+/g) || []).join(' ');
const data = datesFor('in');

describe('exam dates', () => {
  it('has a check date', () => {
    expect(data.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });
  for (const e of data.exams) {
    it(`${e.exam} is a real exam with an official site`, () => {
      expect(examById('in', e.exam)).toBeTruthy();
      expect(officialSource(e.site.url)).toBe(true);
      expect(e.cycles.length).toBeGreaterThan(0);
    });
    for (const c of e.cycles) {
      it(`${e.exam} ${c.id} rows are sound`, () => {
        expect(c.name.en && c.name.hi).toBeTruthy();
        expect(nums(c.name.hi)).toBe(nums(c.name.en));
        const seen = new Set();
        for (const r of c.rows) {
          expect(stageOrder, r.stage).toContain(r.stage);
          expect(seen.has(r.stage), r.stage).toBe(false);
          seen.add(r.stage);
          expect(statuses, r.status).toContain(r.status);
          expect(r.source.startsWith('https://'), r.source).toBe(true);
          expect(officialSource(r.source), r.source).toBe(true);
          // Calendar dates only on confirmed rows, as real dates that the row's own text shows.
          for (const ev of r.events || []) {
            expect(r.status).toBe('confirmed');
            for (const day of [ev.start, ev.end].filter(Boolean)) {
              expect(day).toMatch(/^\d{4}-\d{2}-\d{2}$/);
              expect(new Date(`${day}T00:00:00Z`).toISOString().slice(0, 10)).toBe(day);
              const [y, m, dd] = day.split('-');
              expect(r.value.en.includes(`${dd}.${m}.${y}`) || r.value.en.includes(`${dd}-${m}-${y}`), `${c.id} ${day}`).toBe(true);
            }
            if (ev.end) expect(ev.end > ev.start).toBe(true);
            expect(ev.title.en && ev.title.hi).toBeTruthy();
          }
          if (r.status === 'confirmed') expect(r.value?.en, `${c.id} ${r.stage}`).toBeTruthy();
          if (r.value) expect(nums(r.value.hi), `${c.id} ${r.stage}`).toBe(nums(r.value.en));
        }
      });
    }
  }
  // A current cycle whose notice is more than six months old should have its exam date by now; a stale "unconfirmed" means we stopped checking.
  it('has no current cycle with an old notice and an unconfirmed exam date', () => {
    const cutoff = new Date(`${data.lastChecked}T00:00:00Z`);
    cutoff.setUTCMonth(cutoff.getUTCMonth() - 6);
    const stale = [];
    for (const e of data.exams) {
      for (const c of e.cycles.filter((x) => x.current)) {
        const notice = c.rows.find((r) => r.stage === 'notice');
        const exam = c.rows.find((r) => r.stage === 'exam');
        const m = notice?.value?.en.match(/(\d{2})[.-](\d{2})[.-](\d{4})/);
        if (!m || exam?.status !== 'unconfirmed') continue;
        const published = new Date(`${m[3]}-${m[2]}-${m[1]}T00:00:00Z`);
        if (published < cutoff) stale.push(`${e.exam} ${c.id} (notice ${m[0]})`);
      }
    }
    expect(stale, `Exam date still "unconfirmed" more than 6 months after the notice, as of ${data.lastChecked}. Find the CBT schedule on an official site and confirm it, or mark the cycle as not current: ${stale.join(', ')}`).toEqual([]);
  });
  it('covers more than the first three exams', () => {
    expect(data.exams.length).toBeGreaterThanOrEqual(15);
    for (const id of ['cds', 'nda-na', 'rbi-grade-a', 'up-police-constable', 'up-police-si']) expect(data.exams.some((e) => e.exam === id), id).toBe(true);
  });
  it('accepts only official hosts', () => {
    expect(officialHost('https://ssc.gov.in/x.pdf')).toBe(true);
    expect(officialHost('https://www.rrbchennai.gov.in/a.pdf')).toBe(true);
    expect(officialHost('https://testbook.com/news')).toBe(false);
    expect(officialHost('https://ssc.gov.in.evil.com/')).toBe(false);
  });
});
