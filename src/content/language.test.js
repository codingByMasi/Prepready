// Checks every English and Hindi language notes page: shape, both languages, sources, quiz questions, two-way set links and no repeats of existing sets.
import { describe, expect, it } from 'vitest';
import { exams, sets, setBySlug } from './catalog.js';
import { awarenessQuizSlug, awarenessTopics } from './awareness.js';
import { languageForSet, languageSyllabus, languageTopics } from './language.js';
import { notesAreas, notesTopics } from './notes.js';
import { questionProblems, numbersIn } from './questionProblems.js';
import { officialHost } from './examDates.js';

const both = (o) => Boolean(o?.en?.length) && Boolean(o?.hi?.length);
const words = (paras) => paras.join(' ').split(/\s+/).filter(Boolean).length;
const sameNumbers = (en, hi, what) => expect(numbersIn(hi), what).toEqual(numbersIn(en));
// Dictionaries and grammar references we could read: British Council, Merriam-Webster, Wikipedia, Rekhta, and a government Hindi course.
const SOURCE = /^https:\/\/([a-z0-9-]+\.)*(britishcouncil\.org|merriam-webster\.com|wikipedia\.org|rekhta\.org|gov\.in|nic\.in)\//;
// The word or sentence a question is about: the quoted part, or else the text after the first colon.
const item = (text) => (text.match(/"([^"]+)"/)?.[1] ?? text.split(': ').slice(1).join(': ')).trim();
const oldSets = sets.filter((s) => s.subject === 'english' || s.subject === 'hindi');
const oldTexts = new Set(oldSets.flatMap((s) => s.questions.flatMap((q) => [q.q.en, q.q.hi, item(q.q.en)])));

describe('language notes', () => {
  it('cover six English and six Hindi topics, in order', () => {
    expect(languageTopics.filter((s) => s.country === 'in').map((s) => s.slug)).toEqual([
      'english-grammar-errors', 'english-fill-in-the-blanks', 'english-synonyms-antonyms',
      'english-one-word-substitution', 'english-idioms-phrases', 'english-reading-comprehension',
      'hindi-sandhi', 'hindi-samas', 'hindi-paryayvachi-vilom', 'hindi-muhavare', 'hindi-vakya-shuddhi', 'hindi-apathit-gadyansh',
    ]);
  });

  it('link the official SSC GD notice without stating unconfirmed figures', () => {
    for (const list of Object.values(languageSyllabus)) {
      for (const n of list) {
        expect(officialHost(n.url), n.url).toBe(true);
        expect(n.para, 'no paragraph is claimed').toBeUndefined();
        expect(exams.some((e) => e.id === n.exam), n.exam).toBe(true);
      }
    }
  });

  it('never share a slug with another notes page', () => {
    const others = new Set([...notesTopics, ...awarenessTopics].map((s) => `${s.country}/${s.slug}`));
    for (const s of languageTopics) expect(others.has(`${s.country}/${s.slug}`), s.slug).toBe(false);
  });

  const ids = new Set();
  const items = new Set();
  for (const s of languageTopics) {
    describe(s.slug, () => {
      it('has a valid shape and both languages', () => {
        expect(s.slug).toMatch(new RegExp(`^${s.area}-[a-z0-9-]+$`));
        expect(['english', 'hindi']).toContain(s.area);
        expect(notesAreas).toContain(s.area);
        expect(s.lastChecked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
        for (const f of ['name', 'summary', 'notes', 'facts', 'syllabusItem']) expect(both(s[f]), f).toBe(true);
        expect(s.notes.hi.length).toBe(s.notes.en.length);
        s.notes.en.forEach((p, i) => sameNumbers(p, s.notes.hi[i], `notes paragraph ${i + 1}`));
        sameNumbers(s.summary.en, s.summary.hi, 'summary');
      });

      it('has about 400 words of notes', () => {
        expect(words(s.notes.en)).toBeGreaterThanOrEqual(400);
        expect(words(s.notes.en)).toBeLessThanOrEqual(650);
      });

      it('has a quick facts box with the same facts in both languages', () => {
        expect(s.facts.en.length).toBeGreaterThanOrEqual(5);
        expect(s.facts.hi.length).toBe(s.facts.en.length);
        s.facts.en.forEach((f, i) => sameNumbers(f, s.facts.hi[i], `fact ${i + 1}`));
      });

      it('names its sources, SSC GD and existing sets of its own subject that link back', () => {
        expect(s.sources.length).toBeGreaterThan(0);
        for (const src of s.sources) expect(src.url, src.name).toMatch(SOURCE);
        expect(s.exams).toEqual(['ssc-gd']);
        for (const r of s.related) {
          const set = setBySlug(s.country, r);
          expect(set, r).toBeTruthy();
          expect(set.subject, r).toBe(s.area);
          expect(languageForSet(s.country, r)?.slug, `${r} links back`).toBe(s.slug);
        }
      });

      it('has a quiz id that never clashes with a set', () => {
        expect(awarenessQuizSlug(s.slug)).toMatch(/^notes-/);
        expect(sets.some((x) => x.slug === awarenessQuizSlug(s.slug))).toBe(false);
      });

      it('has exactly 15 questions', () => expect(s.questions).toHaveLength(15));

      for (const q of s.questions) {
        it(`${q.id} is complete, new, with one right answer among 4 different options`, () => {
          expect(ids.has(q.id), 'unique id').toBe(false);
          ids.add(q.id);
          expect(q.id).toMatch(s.area === 'english' ? /^en-[a-z]{3}-\d{2}$/ : /^hi-[a-z]{3}-\d{2}$/);
          expect(questionProblems(q)).toEqual([]);
          expect(q.options.en).toHaveLength(4);
          // Options are the same on both sides; only the error spotting "No error" option is translated, as in the existing sets.
          expect(q.options.hi.map((o) => (o === 'कोई गलती नहीं' ? 'No error' : o))).toEqual(q.options.en);
          expect(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < 4).toBe(true);
          expect(q.checkedBy).toBe('hand');
          expect(q.checkNote.length, 'check note names the page read').toBeGreaterThan(30);
          expect(q.checkNote).toMatch(/read \d{1,2} [A-Z][a-z]{2} \d{4}/);
          sameNumbers(q.explain.en, q.explain.hi, 'explanation');
          for (const text of [q.q.en, q.q.hi, item(q.q.en)]) expect(oldTexts.has(text), `repeats an existing set: ${text}`).toBe(false);
          expect(items.has(item(q.q.en)), 'item used twice').toBe(false);
          items.add(item(q.q.en));
        });
      }
    });
  }
});
