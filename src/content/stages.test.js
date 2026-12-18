// Checks the later exam stage packs (RRB NTPC CBT 2): both languages, an official RRB source, the pattern numbers read in the notice,
// the CBT 1 column that matches the CBT 1 pack, and enough practice questions for each section of a full mock.
import { describe, expect, it } from 'vitest';
import { stages, stageBy } from './stages.js';
import { examById, exams, setsForExam, setsIn } from './catalog.js';
import { caItems } from './currentAffairs.js';

const both = (obj, what) => {
  expect(obj, what).toBeTruthy();
  for (const lang of ['en', 'hi']) {
    const v = obj[lang];
    expect(Array.isArray(v) ? v.length : String(v ?? '').trim().length, `${what} ${lang}`).toBeGreaterThan(0);
  }
};
const iso = /^\d{4}-\d{2}-\d{2}$/;
// The pattern may come only from an RRB board site or indianrailways.gov.in.
const official = (url) => /^https:\/\/(www\.)?(rrb[a-z]+\.gov\.in|indianrailways\.gov\.in)\//.test(url);

describe('later exam stages', () => {
  it('has the RRB NTPC CBT 2 stage', () => {
    expect(stageBy('in', 'rrb-ntpc', 'cbt-2')?.id).toBe('rrb-ntpc-cbt-2');
  });

  for (const p of stages) {
    describe(p.id, () => {
      it('belongs to a real exam and never shares an id with one', () => {
        expect(examById(p.country, p.exam)).toBeTruthy();
        expect(exams.some((e) => e.id === p.id)).toBe(false);
        expect(p.stage).toMatch(/^[a-z0-9-]+$/);
        expect(p.mocks.length).toBeGreaterThan(0);
      });

      it('has every text in English and Hindi', () => {
        for (const k of ['name', 'short', 'fullName', 'intro', 'prepTips', 'notConfirmed', 'patternRef']) both(p[k], k);
        both(p.negative.label, 'negative');
        both(p.cbt1.short, 'cbt1 short');
        both(p.cbt1.ref, 'cbt1 ref');
        for (const s of p.sections) both(s.name, 'section');
        for (const s of p.syllabus) { both(s.name, 'syllabus'); both(s.topics, 'syllabus topics'); }
        for (const f of p.facts) { both(f.label, 'fact label'); both(f.value, 'fact value'); both(f.ref, 'fact ref'); }
      });

      it('cites an official RRB notice with its paragraph and dates', () => {
        expect(official(p.source.url), p.source.url).toBe(true);
        expect(p.source.name).toMatch(/CEN No\. \d{2}\/\d{4}.*para \d+(\.\d+)*/);
        for (const f of p.facts) expect(official(f.url), f.url).toBe(true);
        expect(p.lastChecked).toMatch(iso);
        expect(p.noticeDate).toMatch(iso);
        expect(p.noticeDate < p.lastChecked).toBe(true);
      });

      it('gives a section for every syllabus list and a number of questions for every section', () => {
        expect(p.syllabus.map((s) => s.name.en).sort()).toEqual(p.sections.map((s) => s.name.en).sort());
        for (const s of p.sections) expect(Number.isInteger(s.questions) && s.questions > 0).toBe(true);
      });

      it('has enough practice questions of its own stage for each section of mock 1', () => {
        const sets = setsForExam(p);
        expect(sets.length).toBeGreaterThan(0);
        for (const s of sets) {
          expect(s.stage).toBe(p.stage);
          expect(s.questions.length).toBeGreaterThanOrEqual(10);
        }
        for (const sec of p.sections) {
          const have = sets.filter((s) => (sec.bank || [sec.subject]).includes(s.subject)).reduce((n, s) => n + s.questions.length, 0);
          expect(have, sec.subject).toBeGreaterThanOrEqual(sec.questions);
        }
      });
    });
  }
});

describe('RRB NTPC CBT 2 numbers from CEN 05/2024', () => {
  const p = stageBy('in', 'rrb-ntpc', 'cbt-2');
  const first = examById('in', 'rrb-ntpc');

  it('matches para 13.2.1: 50 + 35 + 35 = 120 questions, 90 minutes (120 for PwBD with a scribe), 1 mark, −1/3 a wrong answer', () => {
    expect(p.sections.map((s) => [s.subject, s.questions])).toEqual([['awareness', 50], ['maths', 35], ['reasoning', 35]]);
    expect(p.minutes).toBe(90);
    expect(p.pwbdMinutes).toBe(120);
    expect(p.marksPerQuestion).toBe(1);
    expect(p.negative.value).toBe(1 / 3);
    expect(p.source.url).toBe('https://rrbahmedabad.gov.in/wp-content/uploads/2024/09/CEN-05-2024-NTPC-Graduate_a11y.pdf');
    expect(p.patternRef.en).toBe('CEN 05/2024, para 13.2.1');
  });

  it('gives CBT 1 (para 13.1) exactly as the CBT 1 pack has it', () => {
    expect(p.cbt1.questions).toEqual(first.sections.map((s) => s.questions));
    expect(p.cbt1.minutes).toBe(first.minutes);
    expect(p.cbt1.negative).toEqual(first.negative.label);
    expect(p.sections.map((s) => s.subject)).toEqual(first.sections.map((s) => s.subject));
  });

  it('keeps CBT 2 sets out of the CBT 1 lists and of every exam that borrows RRB NTPC sets', () => {
    const own = setsIn('in').filter((s) => s.stage === 'cbt-2').map((s) => s.slug);
    expect(own.length).toBe(7);
    for (const e of exams) expect(setsForExam(e).filter((s) => own.includes(s.slug)), e.id).toEqual([]);
  });

  it('has exactly 50 general awareness, 35 maths and 35 reasoning practice questions, all with unique ids', () => {
    const sets = setsForExam(p);
    const count = (subject) => sets.filter((s) => s.subject === subject).reduce((n, s) => n + s.questions.length, 0);
    expect([count('awareness'), count('maths'), count('reasoning')]).toEqual([50, 35, 35]);
    const ids = sets.flatMap((s) => s.questions.map((q) => q.id));
    expect(new Set(ids).size).toBe(120);
  });

  it('takes current affairs only from the PIB bank and checks every maths answer by script', () => {
    const sets = setsForExam(p);
    for (const q of sets.filter((s) => s.subject === 'maths').flatMap((s) => s.questions)) expect(q.check, q.id).toBeTruthy();
    const ga = sets.filter((s) => s.subject === 'awareness').flatMap((s) => s.questions);
    for (const q of ga) {
      expect(q.checkedBy, q.id).toBe('hand');
      expect(q.checkNote.length, q.id).toBeGreaterThan(20);
    }
    const ca = ga.filter((q) => /PIB/.test(q.explain.en));
    expect(ca.length).toBe(12);
    for (const q of ca) {
      expect(q.explain.hi, q.id).toMatch(/PIB/);
      // The note names the bank item it was written from, and that item's own PIB release.
      const id = (q.checkNote.match(/item (ca-[a-z0-9-]+)/) || [])[1];
      const item = caItems.find((x) => x.id === id);
      expect(item, `${q.id} ${id}`).toBeTruthy();
      expect(q.checkNote, q.id).toContain(item.source.url);
    }
  });
});
