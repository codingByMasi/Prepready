// Checks the plan builder on a small made-up exam: same input same plan, one row per day, mocks only every 7 days in the last 30 days,
// time split by question counts, sets coming round again once pages run out, and choices outside the offer falling back to the default.
import { describe, expect, it } from 'vitest';
import { buildPlan, cleanChoice, DAY_OPTIONS, DEFAULT_CHOICE, HOUR_OPTIONS, mockDays, timeSplit } from './buildPlan.js';

const link = (href, kind = 'set') => ({ links: [{ href, name: href, kind }] });
const input = (mocks = 3) => ({
  sections: [
    { name: 'Maths', questions: 30, items: [link('/n/a', 'notes'), link('/s/a1'), link('/s/a2'), { soon: 'Algebra' }], again: [1, 2] },
    { name: 'Reasoning', questions: 20, items: [link('/s/b1'), link('/s/b2')], again: [0, 1] },
    { name: 'GA', questions: 10, items: [link('/n/c', 'notes')], again: [] },
  ],
  mocks: Array.from({ length: mocks }, (x, i) => ({ n: i + 1, href: `/mock-${i + 1}/` })),
  fixed: { daily: '/daily/', mistakes: '/mistakes/', saved: '/saved/' },
});
const all = DAY_OPTIONS.flatMap((days) => HOUR_OPTIONS.map((hours) => ({ days, hours })));

describe('buildPlan', () => {
  it('gives the same plan for the same choice, and one row per day', () => {
    for (const c of all) {
      const a = buildPlan(input(), c);
      expect(JSON.stringify(buildPlan(input(), c))).toBe(JSON.stringify(a));
      expect(a.rows.map((r) => r.day)).toEqual(Array.from({ length: c.days }, (x, i) => i + 1));
      expect(a.rows[c.days - 1].kind).toBe('final');
    }
  });

  it('puts a mock every 7 days only inside the last 30 days, and repeats from mock 1 when the mocks run out', () => {
    expect(mockDays(30)).toEqual([7, 14, 21, 28]);
    expect(mockDays(60)).toEqual([37, 44, 51, 58]);
    expect(mockDays(90)).toEqual([67, 74, 81, 88]);
    for (const c of all) {
      const p = buildPlan(input(), c);
      const mocks = p.rows.filter((r) => r.kind === 'mock');
      expect(mocks.map((r) => r.day)).toEqual(mockDays(c.days));
      for (const r of mocks) expect(r.day).toBeGreaterThan(c.days - 30);
      for (let i = 1; i < mocks.length; i += 1) expect(mocks[i].day - mocks[i - 1].day).toBe(7);
      expect(mocks.map((r) => r.items[0].n)).toEqual([1, 2, 3, 1]);
      expect(mocks.map((r) => r.items[0].retake)).toEqual([false, false, false, true]);
      // A mock and its review take two hours; the rest of the day is study.
      for (const r of mocks) expect(r.items.filter((x) => x.type === 'study').length).toBe(c.hours - 2);
    }
  });

  it('has no mock at all when the exam has none, and keeps a revision day in its place', () => {
    const p = buildPlan(input(0), { days: 30, hours: 4 });
    expect(p.rows.some((r) => r.kind === 'mock')).toBe(false);
    expect(p.mockDays).toEqual([]);
    expect(p.rows.filter((r) => r.kind === 'revise').map((r) => r.day)).toEqual([7, 14, 21, 28]);
  });

  it('keeps a revision day every 7th day before the last 30 days only', () => {
    const p = buildPlan(input(), { days: 90, hours: 2 });
    expect(p.rows.filter((r) => r.kind === 'revise').map((r) => r.day)).toEqual([7, 14, 21, 28, 35, 42, 49, 56]);
    for (const r of p.rows.filter((x) => x.kind === 'revise')) expect(r.items.map((x) => x.href)).toEqual(['/mistakes/', '/saved/', '/daily/']);
  });

  it('fills a study day with one item per hour, shared out by question count', () => {
    const p = buildPlan(input(), { days: 90, hours: 6 });
    const study = p.rows.filter((r) => r.kind === 'study');
    for (const r of study) expect(r.items.length).toBe(6);
    const count = [0, 0, 0];
    for (const r of study) for (const x of r.items) count[x.s] += 1;
    const n = count.reduce((a, b) => a + b, 0);
    expect(Math.abs(count[0] / n - 0.5)).toBeLessThan(0.01);
    expect(Math.abs(count[1] / n - 1 / 3)).toBeLessThan(0.01);
  });

  it('splits the daily minutes by question count, adding up to the hours exactly', () => {
    for (const hours of HOUR_OPTIONS) {
      const s = timeSplit(input().sections, hours);
      expect(s.reduce((a, x) => a + x.minutes, 0)).toBe(hours * 60);
      expect(s[0].minutes).toBeGreaterThan(s[1].minutes);
      expect(s[1].minutes).toBeGreaterThan(s[2].minutes);
    }
    expect(timeSplit(input().sections, 6).map((x) => x.minutes)).toEqual([180, 120, 60]);
  });

  it('uses each page once in order, then brings back only the sets, marked "again"', () => {
    const p = buildPlan(input(), { days: 90, hours: 6 });
    const maths = p.rows.flatMap((r) => r.items).filter((x) => x.type === 'study' && x.s === 0);
    expect(maths.slice(0, 4).map((x) => [x.item, x.again])).toEqual([[0, false], [1, false], [2, false], [3, false]]);
    expect(maths.slice(4, 8).map((x) => [x.item, x.again])).toEqual([[1, true], [2, true], [1, true], [2, true]]);
    // A section with no sets brings back its pages; coverage counts real pages only (not "coming soon").
    expect(p.covered).toBe(6);
    expect(p.total).toBe(6);
  });

  it('falls back to the default for a choice it does not offer', () => {
    expect(cleanChoice({ days: 45, hours: 3 })).toEqual(DEFAULT_CHOICE);
    expect(cleanChoice(null)).toEqual(DEFAULT_CHOICE);
    expect(cleanChoice({ days: 30, hours: 6 })).toEqual({ days: 30, hours: 6 });
    expect(buildPlan(input(), { days: 7, hours: 99 }).rows.length).toBe(DEFAULT_CHOICE.days);
  });
});
