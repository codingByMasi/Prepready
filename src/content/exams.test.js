// Checks every exam pack: group and state, borrowed practice, both languages, official https sources, and a full pool for each mock.
import { describe, expect, it } from 'vitest';
import { countryById, exams, setsForExam } from './catalog.js';
import { groupById, stateById } from './examGroups.js';
import { officialSource } from './officialSource.js';

const both = (o, label) => {
  expect(Array.isArray(o?.en), `${label} en/hi same kind`).toBe(Array.isArray(o?.hi));
  expect(o?.en?.length > 0, `${label} en`).toBe(true);
  expect(o?.hi?.length > 0, `${label} hi`).toBe(true);
  if (Array.isArray(o.en)) expect(o.hi.length, `${label} same length`).toBe(o.en.length);
};
const https = (url, label) => expect(/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}(\/|$)/.test(url || ''), `${label} https link`).toBe(true);
const fact = (f, label) => { both(f.label, `${label} label`); both(f.value, `${label} value`); both(f.ref, `${label} ref`); https(f.url, label); };
const nums = (x) => (x.match(/\d+/g) || []).join(' ');
const banksOf = (s) => (s.choices ? s.choices.map((c) => c.bank) : [s.bank || [s.subject]]);

describe('exam packs', () => {
  it('have unique ids', () => expect(new Set(exams.map((e) => `${e.country}/${e.id}`)).size).toBe(exams.length));
  for (const e of exams) {
    describe(e.id, () => {
      it('has a country, a group, and a state only when it is a state exam', () => {
        expect(countryById(e.country)).toBeTruthy();
        expect(groupById(e.group), 'group').toBeTruthy();
        if (e.group === 'state') expect(stateById(e.state), 'state').toBeTruthy();
        else expect(e.state, 'central exams have no state').toBeUndefined();
      });
      it('borrows practice only from other exams that exist', () => {
        for (const id of e.setsFrom || []) {
          expect(id).not.toBe(e.id);
          expect(exams.some((x) => x.id === id && x.country === e.country), id).toBe(true);
        }
      });
      it('has every text in both languages and official https sources', () => {
        for (const k of ['name', 'fullName', 'intro', 'prepTips']) both(e[k], k);
        both(e.official.name, 'official name');
        https(e.official.url, 'official');
        https(e.source.url, 'source');
        expect(e.source.name.length).toBeGreaterThan(0);
        expect(e.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        for (const s of e.sections) both(s.name, 'section');
        (e.facts || []).forEach((f, i) => fact(f, `fact ${i}`));
        (e.pay || []).forEach((f, i) => fact(f, `pay ${i}`));
        // Where the latest cycle stands: official sources, the same numbers in both languages, and next steps as plain site paths.
        (e.cycleNow || []).forEach((f, i) => {
          fact(f, `cycleNow ${i}`);
          expect(officialSource(f.url), f.url).toBe(true);
          for (const k of ['label', 'value', 'ref']) expect(nums(f[k].hi), `cycleNow ${i} ${k}`).toBe(nums(f[k].en));
        });
        for (const x of e.nextSteps || []) {
          both(x.label, 'next step');
          expect(x.path, 'next step path').toMatch(/^[a-z0-9-]+(\/[a-z0-9-]+)*\/(#[a-z0-9-]+)?$/);
        }
        if (e.nextSteps) expect(e.cycleNow?.length, 'next steps come with cycleNow').toBeGreaterThan(0);
        for (const s of e.syllabus || []) { both(s.name, 'syllabus subject'); both(s.topics, 'syllabus topics'); }
        if (e.syllabus) { expect(e.syllabusSource.name.length).toBeGreaterThan(0); https(e.syllabusSource.url, 'syllabus source'); }
      });
      it('gives section marks, when it has them, as numbers on every section that add up to the total', () => {
        const own = e.sections.filter((s) => s.marks !== undefined);
        if (e.negative.ofQuestion !== undefined) expect(e.negative.ofQuestion, 'negative.ofQuestion').toBe(true);
        if (!own.length) return;
        expect(own.length, 'marks on every section or none').toBe(e.sections.length);
        for (const s of own) {
          expect(typeof s.marks, `${s.subject} marks`).toBe('number');
          expect(s.marks, `${s.subject} marks`).toBeGreaterThan(0);
          expect(s.questions, `${s.subject} questions`).toBeGreaterThan(0);
          if (e.marksPerQuestion != null) expect(s.marks, `${s.subject} marks agree with marksPerQuestion`).toBeCloseTo(s.questions * e.marksPerQuestion, 6);
        }
        if (e.totalMarks != null) expect(own.reduce((n, s) => n + s.marks, 0), 'section marks add up to totalMarks').toBeCloseTo(e.totalMarks, 6);
      });
      it('gives section times, when it has them, on every section, adding up to the exam time', () => {
        const timed = e.sections.filter((s) => s.minutes !== undefined);
        if (!timed.length) return;
        expect(timed.length, 'minutes on every section or none').toBe(e.sections.length);
        for (const s of timed) expect(Number.isInteger(s.minutes) && s.minutes > 0, `${s.subject} minutes`).toBe(true);
        expect(timed.reduce((n, s) => n + s.minutes, 0), 'section minutes add up to the exam minutes').toBe(e.minutes);
      });
      if (e.patternConfirmed === false) {
        it('says what could not be confirmed', () => both(e.notConfirmed, 'notConfirmed'));
      } else {
        it('has a full pattern, and practice for every section when it has mocks', () => {
          expect(typeof e.negative.value).toBe('number');
          expect(e.minutes).toBeGreaterThan(0);
          const sets = setsForExam(e);
          for (const s of e.sections) {
            expect(s.questions, s.subject).toBeGreaterThan(0);
            if (e.mock === false) continue;
            for (const bank of banksOf(s)) {
              const pool = sets.filter((x) => bank.includes(x.subject)).reduce((n, x) => n + x.questions.length, 0);
              expect(pool, `${s.subject} pool`).toBeGreaterThanOrEqual(s.questions);
            }
          }
        });
      }
    });
  }
});
