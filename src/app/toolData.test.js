// Checks the mock test picks: right counts, no repeats inside a mock, and the time cut for a left-out section.
import { describe, expect, it } from 'vitest';
import { examsIn } from '../content/catalog.js';
import { dailyData, mockData } from './toolData.js';
import { mockNumbers } from './routes.js';

describe('mock tests', () => {
  it('gives no mock to an exam whose pattern is not confirmed', () => {
    for (const e of examsIn('in').filter((x) => x.patternConfirmed === false || x.mock === false)) expect(mockData('in', e.id, 1, 'en')).toBeNull();
  });
  it('keeps state-only sets out of the daily quiz and other exams\' mocks', () => {
    const daily = dailyData('in', 'en').pool.awareness.map((q) => q.id);
    expect(daily.some((id) => id.startsWith('upgk'))).toBe(false);
    const ids = mockData('in', 'rrb-ntpc', 1, 'en').sections.flatMap((s) => s.questions.map((q) => q.id));
    expect(ids.some((id) => id.startsWith('upgk'))).toBe(false);
  });
  for (const e of examsIn('in').filter((x) => x.patternConfirmed !== false && x.mock !== false)) {
    for (const n of mockNumbers) {
      it(`${e.id} mock ${n} has the exam's question counts and no repeats`, () => {
        const m = mockData('in', e.id, n, 'en');
        const ids = m.sections.flatMap((s) => s.questions.map((q) => q.id));
        expect(new Set(ids).size).toBe(ids.length);
        const wanted = e.sections.reduce((k, s) => k + s.questions, 0);
        expect(m.count).toBe(wanted);
        for (const s of m.sections.filter((x) => x.choices)) {
          for (const c of s.choices) {
            expect(c.questions).toHaveLength(s.questions.length);
            expect(new Set(c.questions.map((q) => q.id)).size).toBe(c.questions.length);
          }
        }
        expect(m.minutes).toBeGreaterThan(0);
      });
    }
  }
  it('gives SSC GD a full 60 minute mock with an English or Hindi choice', () => {
    const m = mockData('in', 'ssc-gd', 1, 'hi');
    expect(m.skipped).toHaveLength(0);
    expect(m.minutes).toBe(60);
    const lang = m.sections.find((s) => s.choices);
    expect(lang.choices.map((c) => c.key)).toEqual(['english', 'hindi']);
    const hin = lang.choices[1].questions.map((q) => q.id);
    expect(hin.every((id) => id.startsWith('hin'))).toBe(true);
  });
  it('gives the two SSC GD mocks different language questions', () => {
    const ids = (n) => mockData('in', 'ssc-gd', n, 'en').sections.find((s) => s.choices).choices[0].questions.map((q) => q.id);
    const a = new Set(ids(1));
    expect(ids(2).filter((id) => a.has(id)).length).toBeLessThan(10);
  });
  it('gives the two mocks mostly different questions', () => {
    const ids = (n) => new Set(mockData('in', 'rrb-ntpc', n, 'en').sections.flatMap((s) => s.questions.map((q) => q.id)));
    const a = ids(1);
    const shared = [...ids(2)].filter((id) => a.has(id));
    expect(shared.length).toBeLessThan(10);
  });
  it('gives the three mocks of each exam almost no shared questions', () => {
    for (const e of examsIn('in').filter((x) => x.patternConfirmed !== false && x.mock !== false)) {
      const ids = (n) => mockData('in', e.id, n, 'en').sections.flatMap((s) => (s.choices || [s]).flatMap((c) => c.questions.map((q) => q.id)));
      const seen = new Map();
      for (const n of mockNumbers) for (const id of ids(n)) seen.set(id, (seen.get(id) || 0) + 1);
      const repeats = [...seen.values()].filter((k) => k > 1).length;
      expect(repeats, e.id).toBeLessThan(10);
    }
  });
  it('fills the daily pool for every subject', () => {
    const { pool } = dailyData('in', 'en');
    for (const k of ['maths', 'reasoning', 'science', 'awareness']) expect(pool[k].length).toBeGreaterThan(10);
  });
  it('gives IBPS PO mocks each section\'s own marks and a cut that is a share of the question\'s marks', () => {
    const m = mockData('in', 'ibps-po', 1, 'en');
    expect(m.skipped).toHaveLength(0);
    expect(m.exam.negOfQuestion).toBe(true);
    expect(m.sections.map((s) => [s.questions.length, s.sectionMarks, s.sectionQuestions])).toEqual([[30, 30, 30], [35, 30, 35], [35, 40, 35]]);
  });
  it('times IBPS and SBI prelims mocks section by section, 20 minutes each, as their notices say', () => {
    for (const id of ['ibps-po', 'ibps-clerk', 'sbi-po', 'sbi-clerk']) {
      const m = mockData('in', id, 1, 'en');
      expect(m.sections.map((s) => s.minutes), id).toEqual([20, 20, 20]);
      expect(m.minutes, id).toBe(60);
    }
    expect(mockData('in', 'rrb-group-d', 1, 'en').sections.some((s) => 'minutes' in s)).toBe(false);
  });
  it('leaves every other exam\'s mock on one mark per question', () => {
    for (const e of examsIn('in').filter((x) => x.id !== 'ibps-po' && x.patternConfirmed !== false && x.mock !== false)) {
      const m = mockData('in', e.id, 1, 'en');
      expect(m.exam.negOfQuestion, e.id).toBeUndefined();
      expect(m.sections.some((s) => 'sectionMarks' in s), e.id).toBe(false);
    }
  });
});
