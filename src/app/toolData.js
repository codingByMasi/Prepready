// Build time: the data for the daily quiz, typing test and mock test pages.
import { examById, examsIn, sameStage, setsIn } from '../content/catalog.js';
import { typingPassages } from '../content/typing/passages.js';
import { pick } from '../shared/i18n/i18n.js';
import { poolOf } from '../content/examGroups.js';
import { seededShuffle } from '../shared/lib/seeded.js';

// One question in the page language, tagged with its set so a page can link back to the full solution set.
const localQ = (s, q, lang) => ({
  id: q.id, set: s.slug, setTitle: pick(s.title, lang),
  q: pick(q.q, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explain, lang),
});

// exam limits the pool to sets made for that exam (and its stage) or the exams it borrows from (mocks); without it, state-only sets (with a region) are left out (daily quiz).
const questionsOf = (country, subjects, lang, exam) => setsIn(country)
  .filter((s) => subjects.includes(s.subject) && (exam ? sameStage(s, exam) && poolOf(exam).some((id) => s.exams.includes(id)) : !s.region))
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
  // Only exams whose cut is a share of each question's own marks (IBPS PO) carry this, so other pages keep the same data.
  ...(e.negative.ofQuestion && { negOfQuestion: true }),
  questions: e.sections.reduce((n, s) => n + s.questions, 0),
});

export const typingData = () => ({ passages: typingPassages });

// The nth block of a shuffled pool, so mock 1 and mock 2 overlap as little as the bank allows.
function block(exam, bank, seed, size, n, lang) {
  const pool = seededShuffle(questionsOf(exam.country, bank, lang, exam), seed);
  if (!pool.length) return [];
  const start = ((n - 1) * size) % pool.length;
  return Array.from({ length: Math.min(size, pool.length) }, (_, i) => pool[(start + i) % pool.length]);
}

// A section with its own marks (IBPS PO maths: 30 marks for 35 questions) tells the scorer so; others score at the exam's one rate.
// A section with its own time (IBPS and SBI prelims: 20 minutes each) is timed on its own in the mock.
const ownMarks = (sec) => ({ ...(sec.marks != null && { sectionMarks: sec.marks, sectionQuestions: sec.questions }), ...(sec.minutes != null && { minutes: sec.minutes }) });

// Mock test n. A section with choices (SSC GD: English or Hindi) carries one block per choice; the visitor picks one.
export function pickMock(exam, n, lang) {
  const sections = [];
  const skipped = [];
  for (const sec of exam.sections) {
    const name = pick(sec.name, lang);
    if (sec.choices) {
      const choices = sec.choices
        .map((c) => ({ key: c.key, name: pick(c.name, lang), questions: block(exam, c.bank, `${exam.id}/${c.key}`, sec.questions, n, lang) }))
        .filter((c) => c.questions.length);
      if (choices.length) sections.push({ name, questions: choices[0].questions, choices, ...ownMarks(sec) });
      else skipped.push({ name, questions: sec.questions });
      continue;
    }
    const questions = block(exam, sec.bank || [sec.subject], `${exam.id}/${sec.subject}`, sec.questions, n, lang);
    if (questions.length) sections.push({ name, questions, ...ownMarks(sec) });
    else skipped.push({ name, questions: sec.questions });
  }
  return { sections, skipped };
}

export function mockData(country, examId, n, lang) {
  const e = examById(country, examId);
  if (!e || e.patternConfirmed === false || e.mock === false) return null;
  return mockFromPack(e, n, lang);
}

// The mock of any pack with sections and marking: an exam, or a later stage of one (RRB NTPC CBT 2).
export function mockFromPack(e, n, lang) {
  const { sections, skipped } = pickMock(e, n, lang);
  const basics = examBasics(e, lang);
  const count = sections.reduce((k, s) => k + s.questions.length, 0);
  // Separately timed sections add up their own times; otherwise, with a section left out, the time shrinks in the same proportion.
  const timed = sections.length > 0 && sections.every((s) => s.minutes != null);
  const minutes = timed ? sections.reduce((n, s) => n + s.minutes, 0) : Math.round((e.minutes * count) / basics.questions);
  return { exam: basics, n, minutes, count, sections, skipped };
}
