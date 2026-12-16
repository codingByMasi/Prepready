// Build time: the data for the daily quiz, marks calculator, typing test and mock test pages.
import { examById, examsIn, setsIn } from '../content/catalog.js';
import { typingPassages } from '../content/typing/passages.js';
import { pick } from '../shared/i18n/i18n.js';
import { seededShuffle } from '../shared/lib/seeded.js';

// One question in the page language, tagged with its set so a page can link back to the full solution set.
const localQ = (s, q, lang) => ({
  id: q.id, set: s.slug, setTitle: pick(s.title, lang),
  q: pick(q.q, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explain, lang),
});

const questionsOf = (country, subjects, lang) => setsIn(country)
  .filter((s) => subjects.includes(s.subject))
  .flatMap((s) => s.questions.map((q) => localQ(s, q, lang)));

// Daily quiz: every question by subject. The browser picks today's 10 from this pool.
export function dailyData(country, lang) {
  const pool = {};
  for (const subject of ['maths', 'reasoning', 'science', 'awareness']) pool[subject] = questionsOf(country, [subject], lang);
  return { pool };
}

const examBasics = (e, lang) => ({
  id: e.id, name: pick(e.name, lang), minutes: e.minutes, marksPerQuestion: e.marksPerQuestion,
  negValue: e.negative.value, neg: pick(e.negative.label, lang),
  questions: e.sections.reduce((n, s) => n + s.questions, 0),
});

export const marksData = (country, lang) => ({ exams: examsIn(country).map((e) => examBasics(e, lang)) });

export const typingData = () => ({ passages: typingPassages });

// Mock test n: each section takes the next block of its shuffled pool, so mock 1 and mock 2 overlap as little as the bank allows.
export function pickMock(exam, n, lang) {
  const sections = [];
  const skipped = [];
  for (const sec of exam.sections) {
    const name = pick(sec.name, lang);
    const pool = seededShuffle(questionsOf(exam.country, sec.bank || [sec.subject], lang), `${exam.id}/${sec.subject}`);
    if (!pool.length) { skipped.push({ name, questions: sec.questions }); continue; }
    const start = ((n - 1) * sec.questions) % pool.length;
    const questions = Array.from({ length: Math.min(sec.questions, pool.length) }, (_, i) => pool[(start + i) % pool.length]);
    sections.push({ name, questions });
  }
  return { sections, skipped };
}

export function mockData(country, examId, n, lang) {
  const e = examById(country, examId);
  if (!e) return null;
  const { sections, skipped } = pickMock(e, n, lang);
  const basics = examBasics(e, lang);
  const count = sections.reduce((k, s) => k + s.questions.length, 0);
  // With a section left out, the time shrinks in the same proportion.
  const minutes = Math.round((e.minutes * count) / basics.questions);
  return { exam: basics, n, minutes, count, sections, skipped };
}
