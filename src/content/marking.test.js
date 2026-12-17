// Checks the official marking rules file: official sources, the exam packs agree with it, and every number against the notices.
import { describe, expect, it } from 'vitest';
import { markCategories, markingFor } from './marking.js';
import { examsIn } from './catalog.js';
import { officialHost } from './examDates.js';

const data = markingFor('in');
const byId = Object.fromEntries(data.exams.map((e) => [e.exam, e]));

// Typed again from RRB CEN 09/2025 para 14.1 and the SSC GD 2026 notice paras 12.1, 12.1.2 and 14.2.
const fromNotice = {
  'rrb-group-d': { questions: 100, marks: 1, neg: [1, 3], pass: { UR: 40, EWS: 40, OBC: 30, SC: 30, ST: 30 } },
  'ssc-gd': { questions: 80, marks: 2, neg: [1, 4], pass: { UR: 30, EWS: 25, OBC: 25, SC: 20, ST: 20, ESM: 20 } },
};
// Typed again from the SSC write-up of 12.10.2026, para 7.2 (SSF, male, all India, normalised marks).
const sscCutoff = { UR: 146.17817, EWS: 144.20658, OBC: 145.55766, SC: 140.95414, ST: 135.03155, ESM: 100.52099 };

describe('official marking rules for India', () => {
  // Only exams with a confirmed pattern can have a marking entry; an entry also needs the board's notice and cut-off, so newer confirmed exams may have none yet.
  const confirmed = examsIn('in').filter((x) => x.patternConfirmed !== false && byId[x.id]);
  it('covers each exam once, only exams with a confirmed pattern, and the first three exams', () => {
    const ids = data.exams.map((e) => e.exam);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(examsIn('in').find((x) => x.id === id)?.patternConfirmed, id).not.toBe(false);
    for (const id of ['rrb-group-d', 'rrb-ntpc', 'ssc-gd']) expect(ids).toContain(id);
  });

  it.each(data.exams.map((e) => [e.exam, e]))('%s: sources are official and dated', (id, e) => {
    for (const url of [e.notice.url, e.cutoff.url]) {
      expect(url.startsWith('https://'), url).toBe(true);
      expect(officialHost(url), url).toBe(true);
    }
    expect(e.notice.no).toBeTruthy();
    expect(e.notice.checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(['confirmed', 'unconfirmed']).toContain(e.status);
    expect(['RRB', 'SSC']).toContain(e.board);
    if (e.status === 'confirmed') expect(e.notice.para).toBeTruthy();
  });

  it.each(confirmed.map((x) => [x.id, x]))('%s: the exam pack agrees with the marking file', (id, x) => {
    const e = byId[id];
    expect(x.sections.reduce((n, s) => n + s.questions, 0)).toBe(e.questions);
    expect(x.marksPerQuestion).toBe(e.marksPerQuestion);
    expect(x.negative.value).toBeCloseTo(e.negative.num / e.negative.den, 6);
  });

  it.each(Object.entries(fromNotice))('%s: numbers match the notice', (id, n) => {
    const e = byId[id];
    expect(e.status).toBe('confirmed');
    expect(e.questions).toBe(n.questions);
    expect(e.marksPerQuestion).toBe(n.marks);
    expect([e.negative.num, e.negative.den]).toEqual(n.neg);
    expect(e.qualifying.percent).toEqual(n.pass);
  });

  it('SSC GD last cut-off matches the official write-up', () => {
    const c = byId['ssc-gd'].cutoff;
    expect(c.status).toBe('confirmed');
    expect(c.values).toEqual(sscCutoff);
    expect(c.date).toBe('2026-10-12');
    expect(c.scope).toBe('SsfMale');
  });

  it('a cut-off not read from an official result has no numbers', () => {
    for (const e of data.exams) if (e.cutoff.status !== 'confirmed') expect(e.cutoff.values).toBeUndefined();
  });

  it('uses only known categories', () => {
    for (const e of data.exams) {
      for (const c of Object.keys(e.qualifying?.percent || {})) expect(markCategories).toContain(c);
      for (const c of Object.keys(e.cutoff.values || {})) expect(markCategories).toContain(c);
    }
  });
});
