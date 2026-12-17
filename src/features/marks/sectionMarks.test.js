// Checks section-wise marks: each section's marks and negative marking, qualifying-only sections and the input checks.
import { describe, expect, it } from 'vitest';
import { percentOf, scorePaper, scoreSection } from './sectionMarks.js';
import { calcExams, scorable, sectionsOf } from '../../content/calcExams.js';
import { examsIn } from '../../content/catalog.js';

const exam = (id) => calcExams('in').find((e) => e.id === id);
const fill = (e, counts) => Object.fromEntries(e.sections.map((s, i) => [s.key, { right: counts[i][0], wrong: counts[i][1] }]));

describe('one section', () => {
  it('adds marks for right answers and cuts for wrong ones', () => {
    expect(scoreSection({ questions: 25, max: 50, cut: 0.5 }, 20, 4)).toMatchObject({ plus: 40, minus: 2, total: 38, left: 1 });
  });
  it('treats an empty box as 0 and checks the counts', () => {
    expect(scoreSection({ questions: 10, max: 10, cut: 0.25 }, '', '')).toMatchObject({ total: 0, left: 10 });
    expect(scoreSection({ questions: 10, max: 10, cut: 0.25 }, 8, 3).error).toBe('marksErrSection');
    expect(scoreSection({ questions: 10, max: 10, cut: 0.25 }, 2.5, 0).error).toBe('marksErrWhole');
    expect(scoreSection({ questions: 10, max: 10, cut: 0.25 }, -1, 0).error).toBe('marksErrWhole');
  });
});

describe('whole papers from the exam packs', () => {
  it('RRB Group D: 1 mark each, 1/3 cut, total of all sections', () => {
    const e = exam('rrb-group-d');
    const r = scorePaper(e, fill(e, [[20, 3], [18, 3], [24, 3], [15, 3]]));
    expect(r.max).toBe(100);
    expect(r.total).toBe(73); // 77 right − 12 × 1/3
    expect(r.right).toBe(77);
    expect(r.left).toBe(100 - 77 - 12);
  });
  it('SSC CGL Tier-I: 2 marks each, 0.5 cut', () => {
    const e = exam('ssc-cgl');
    const r = scorePaper(e, fill(e, [[20, 5], [20, 5], [20, 5], [20, 5]]));
    expect(r).toMatchObject({ max: 200, plus: 160, minus: 10, total: 150 });
  });
  it('IBPS PO: section marks differ from question counts, and the cut is 1/4 of that question\'s marks', () => {
    const e = exam('ibps-po');
    expect(e.sections.map((s) => s.max)).toEqual([30, 30, 40]);
    const r = scorePaper(e, fill(e, [[30, 0], [35, 0], [35, 0]]));
    expect(r.total).toBe(100);
    const q = scorePaper(e, fill(e, [[0, 4], [0, 7], [0, 7]]));
    // English: 4 × 1/4 × 1 = 1; Quant: 7 × 1/4 × 30/35 = 1.5; Reasoning: 7 × 1/4 × 40/35 = 2.
    expect(q.rows.map((x) => x.minus)).toEqual([1, 1.5, 2]);
    expect(q.total).toBe(-4.5);
  });
  it('SSC MTS: Session I has no negative marking, Session II cuts 1 mark', () => {
    const e = exam('ssc-mts');
    expect(e.sections.map((s) => s.cut)).toEqual([0, 0, 1, 1]);
    const r = scorePaper(e, fill(e, [[10, 10], [10, 10], [10, 10], [10, 10]]));
    expect(r.max).toBe(270);
    expect(r.total).toBe(120 - 20);
  });
  it('LIC AAO prelims: English is scored but not added to the total of 70', () => {
    const e = exam('lic-aao');
    const r = scorePaper(e, fill(e, [[30, 5], [30, 5], [25, 5]]));
    expect(r.max).toBe(70);
    expect(r.total).toBe(60);
    expect(r.rows[2]).toMatchObject({ counted: false, total: 25 });
  });
  it('any section error stops the total', () => {
    const e = exam('rrb-ntpc');
    expect(scorePaper(e, fill(e, [[41, 0], [0, 0], [0, 0]])).error).toBe(true);
  });
  it('pass marks as marks out of the counted total', () => {
    expect(percentOf(100, 40)).toBe(40);
    expect(percentOf(160, 30)).toBe(48);
    expect(percentOf(150, 60)).toBe(90);
  });
});

describe('which exams the calculator can score', () => {
  const all = calcExams('in');
  it('takes every confirmed, complete pattern and nothing else', () => {
    for (const e of examsIn('in')) expect(all.some((x) => x.id === e.id), e.id).toBe(scorable(e));
    expect(all.length).toBeGreaterThanOrEqual(30);
    for (const id of ['rrb-group-d', 'rrb-ntpc', 'ssc-gd', 'ssc-cgl', 'ibps-po', 'ctet']) expect(all.some((e) => e.id === id), id).toBe(true);
  });
  it('agrees with the sections and negative marks of each pack', () => {
    for (const e of all) {
      const pack = examsIn('in').find((x) => x.id === e.id);
      expect(e.sections.length).toBe(pack.sections.length);
      for (const s of e.sections) {
        expect(s.max).toBeGreaterThan(0);
        expect(s.cut).toBeGreaterThanOrEqual(0);
        expect(s.cut).toBeLessThanOrEqual(s.max / s.questions);
      }
    }
  });
  it('never scores a pattern that is not confirmed', () => {
    const p = { patternConfirmed: false, negative: { value: 0.25 }, marksPerQuestion: 1, sections: [{ questions: 10 }] };
    expect(scorable(p)).toBe(false);
    expect(scorable({ ...p, patternConfirmed: undefined, negative: { value: null } })).toBe(false);
    expect(sectionsOf({ ...p, negative: { value: 0.25 } }, { notCounted: [0] })[0]).toMatchObject({ max: 10, cut: 0.25, counted: false });
  });
});
