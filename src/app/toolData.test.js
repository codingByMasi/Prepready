// Checks the mock test picks: right counts, no repeats inside a mock, and the time cut for a left-out section.
import { describe, expect, it } from 'vitest';
import { examsIn } from '../content/catalog.js';
import { dailyData, mockData } from './toolData.js';
import { mockNumbers } from './routes.js';

describe('mock tests', () => {
  for (const e of examsIn('in')) {
    for (const n of mockNumbers) {
      it(`${e.id} mock ${n} has the exam's question counts and no repeats`, () => {
        const m = mockData('in', e.id, n, 'en');
        const ids = m.sections.flatMap((s) => s.questions.map((q) => q.id));
        expect(new Set(ids).size).toBe(ids.length);
        const wanted = e.sections.filter((s) => s.subject !== 'language').reduce((k, s) => k + s.questions, 0);
        expect(m.count).toBe(wanted);
        expect(m.minutes).toBeGreaterThan(0);
      });
    }
  }
  it('leaves out the SSC GD language section and cuts its time to 45 minutes', () => {
    const m = mockData('in', 'ssc-gd', 1, 'hi');
    expect(m.skipped).toHaveLength(1);
    expect(m.minutes).toBe(45);
  });
  it('gives the two mocks mostly different questions', () => {
    const ids = (n) => new Set(mockData('in', 'rrb-ntpc', n, 'en').sections.flatMap((s) => s.questions.map((q) => q.id)));
    const a = ids(1);
    const shared = [...ids(2)].filter((id) => a.has(id));
    expect(shared.length).toBeLessThan(10);
  });
  it('fills the daily pool for every subject', () => {
    const { pool } = dailyData('in', 'en');
    for (const k of ['maths', 'reasoning', 'science', 'awareness']) expect(pool[k].length).toBeGreaterThan(10);
  });
});
