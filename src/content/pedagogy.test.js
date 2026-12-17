// Checks the CTET Child Development and Pedagogy notes and sets: count, one right answer, both languages, sources and two-way links.
import { describe, expect, it } from 'vitest';
import { examById, exams, sets, setBySlug } from './catalog.js';
import { pedagogyForSet, pedagogyGuides, pedagogySyllabus, pedagogyTopics } from './pedagogy.js';
import { awarenessQuizSlug, awarenessTopics } from './awareness.js';
import { languageTopics } from './language.js';
import { notesAreas, notesTopics } from './notes.js';
import { questionProblems, numbersIn } from './questionProblems.js';

const both = (o) => Boolean(o?.en?.length) && Boolean(o?.hi?.length);
const words = (paras) => paras.join(' ').split(/\s+/).filter(Boolean).length;
const sameNumbers = (en, hi, what) => expect(numbersIn(hi), what).toEqual(numbersIn(en));
// Official Indian government pages (NCERT, CBSE, India Code, PIB, the ministry) or Wikipedia where no official page covered a point.
const SOURCE = /^https:\/\/([a-z0-9-]+\.)*(gov\.in|nic\.in|wikipedia\.org)\//;
// Catch-all options make two answers defensible, so none are allowed.
const CATCH_ALL = /all of (the )?above|none of (the )?(above|these)|\bboth [ab]\b|इनमें से कोई नहीं|उपरोक्त सभी/i;
const inTopics = pedagogyTopics.filter((s) => s.country === 'in');
const cdpSets = sets.filter((s) => s.subject === 'pedagogy');

// One question: four different options in both languages, one proven right answer, matching numbers, and a hand check that names its page.
function checkQuestion(q, idPattern) {
  expect(q.id).toMatch(idPattern);
  expect(questionProblems(q)).toEqual([]);
  expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4).toBe(true);
  for (const l of ['en', 'hi']) for (const o of q.options[l]) expect(o, q.id).not.toMatch(CATCH_ALL);
  sameNumbers(q.explain.en, q.explain.hi, `${q.id} explanation`);
  if (q.check) return;
  expect(q.checkedBy).toBe('hand');
  expect(q.checkNote).toMatch(/^.+\(https:\/\/[^ ]+, read \d{1,2} [A-Z][a-z]{2} \d{4}\): .{20,}/);
}

describe('child development and pedagogy notes', () => {
  it('cover the eight topics of the spec, in order', () => {
    expect(inTopics.map((s) => s.slug)).toEqual([
      'cdp-development-and-learning', 'cdp-heredity-and-environment', 'cdp-piaget-vygotsky-kohlberg', 'cdp-inclusive-education',
      'cdp-learning-and-motivation', 'cdp-assessment-cce', 'cdp-gender-and-socialisation', 'cdp-language-and-thought',
    ]);
  });

  it('take the section and syllabus from the CTET bulletin the CTET guide cites', () => {
    const ctet = examById('in', 'ctet');
    expect(pedagogySyllabus.in.map((n) => n.url)).toEqual([ctet.source.url]);
    const section = ctet.sections.find((s) => s.subject === 'pedagogy');
    expect(section.questions).toBe(30);
    for (const id of pedagogyGuides.in) expect(examById('in', id), id).toBeTruthy();
  });

  it('never share a slug with another notes page', () => {
    const other = new Set([...notesTopics, ...awarenessTopics, ...languageTopics].map((s) => `${s.country}/${s.slug}`));
    for (const s of pedagogyTopics) expect(other.has(`${s.country}/${s.slug}`), s.slug).toBe(false);
  });

  const ids = new Set();
  for (const s of pedagogyTopics) {
    describe(s.slug, () => {
      it('has a valid shape and both languages, with the same numbers', () => {
        expect(s.area).toBe('pedagogy');
        expect(notesAreas).toContain(s.area);
        expect(s.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        for (const f of ['name', 'summary', 'notes', 'facts', 'syllabusItem']) expect(both(s[f]), f).toBe(true);
        expect(s.notes.hi.length).toBe(s.notes.en.length);
        s.notes.en.forEach((p, i) => sameNumbers(p, s.notes.hi[i], `notes paragraph ${i + 1}`));
        sameNumbers(s.summary.en, s.summary.hi, 'summary');
        sameNumbers(s.syllabusItem.en, s.syllabusItem.hi, 'syllabus item');
      });

      it('has about 500 words of notes and a quick facts box', () => {
        expect(words(s.notes.en)).toBeGreaterThanOrEqual(400);
        expect(words(s.notes.en)).toBeLessThanOrEqual(650);
        expect(s.facts.en.length).toBeGreaterThanOrEqual(5);
        expect(s.facts.hi.length).toBe(s.facts.en.length);
        s.facts.en.forEach((f, i) => sameNumbers(f, s.facts.hi[i], `fact ${i + 1}`));
      });

      it('names its sources, is for CTET, and its sets link back', () => {
        for (const src of s.sources) expect(src.url, src.name).toMatch(SOURCE);
        expect(s.exams).toEqual(['ctet']);
        expect(s.related.length).toBeGreaterThan(0);
        for (const r of s.related) {
          expect(setBySlug(s.country, r)?.subject, r).toBe('pedagogy');
          expect(pedagogyForSet(s.country, r), `${r} links back`).toBeTruthy();
        }
        expect(setBySlug(s.country, awarenessQuizSlug(s.slug))).toBeFalsy();
      });

      it('has exactly 15 hand-checked questions', () => {
        expect(s.questions).toHaveLength(15);
        for (const q of s.questions) {
          expect(ids.has(q.id), `${q.id} unique`).toBe(false);
          ids.add(q.id);
          checkQuestion(q, /^cdp-[a-z]{3}-\d{2}$/);
          expect(q.checkedBy).toBe('hand');
        }
      });
    });
  }
});

describe('child development and pedagogy sets', () => {
  it('are two sets of 30 questions, the size of the CTET section, for CTET', () => {
    expect(cdpSets.map((s) => s.slug)).toEqual(['cdp-practice-set-1', 'cdp-practice-set-2']);
    for (const s of cdpSets) {
      expect(s.questions).toHaveLength(30);
      expect(s.exams).toEqual(['ctet']);
      expect(exams.some((e) => e.id === 'ctet')).toBe(true);
      expect(s.intro.hi.length).toBe(s.intro.en.length);
      s.intro.en.forEach((p, i) => sameNumbers(p, s.intro.hi[i], `${s.slug} intro ${i + 1}`));
    }
  });

  it('have checked questions with unique ids and spread-out answers', () => {
    const seen = new Set();
    for (const s of cdpSets) {
      const n = s.slug.slice(-1);
      for (const q of s.questions) {
        expect(seen.has(q.id), q.id).toBe(false);
        seen.add(q.id);
        checkQuestion(q, new RegExp(`^cdp${n}-\\d{2}$`));
      }
      for (const a of [0, 1, 2, 3]) expect(s.questions.filter((q) => q.answer === a).length, `${s.slug} answer ${a}`).toBeGreaterThan(3);
    }
  });

  it('each link back to a notes page', () => {
    for (const s of cdpSets) expect(pedagogyForSet('in', s.slug), s.slug).toBeTruthy();
  });

  it('total 180 questions with the quizzes', () => {
    const quiz = inTopics.reduce((n, s) => n + s.questions.length, 0);
    const set = cdpSets.reduce((n, s) => n + s.questions.length, 0);
    expect(quiz + set).toBe(180);
  });
});
