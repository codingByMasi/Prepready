// Build time: the maths and reasoning notes index and topic pages for one country in the page language.
import { examById, setBySlug } from '../content/catalog.js';
import { notesForSet, notesIn, notesSyllabus, notesTopic } from '../content/notes.js';
import { pick } from '../shared/i18n/i18n.js';

const topicSummary = (s, lang) => ({ slug: s.slug, area: s.area, name: pick(s.name, lang), summary: pick(s.summary, lang) });

const relatedSet = (s, lang) => ({ slug: s.slug, title: pick(s.title, lang), subject: s.subject, level: s.level, count: s.questions.length });

// The worked examples go to the page without their machine checks.
const example = (e, lang) => ({ id: e.id, question: pick(e.question, lang), steps: pick(e.steps, lang), answer: pick(e.answer, lang) });

export function notesIndexData(country, lang) {
  const list = notesIn(country);
  if (!list.length) return null;
  return { topics: list.map((s) => topicSummary(s, lang)), syllabus: notesSyllabus[country] || null };
}

export function notesTopicData(country, slug, lang) {
  const s = notesTopic(country, slug);
  if (!s) return null;
  const list = notesIn(country);
  const after = list[(list.indexOf(s) + 1) % list.length];
  return {
    topic: {
      ...topicSummary(s, lang), lastChecked: s.lastChecked, sources: s.sources, syllabusItem: s.syllabusItem,
      notes: pick(s.notes, lang), formulas: pick(s.formulas, lang), examples: s.examples.map((e) => example(e, lang)),
      exams: s.exams.map((id) => ({ id, name: pick(examById(country, id)?.name, lang) })),
    },
    related: s.related.map((r) => setBySlug(country, r)).filter(Boolean).map((r) => relatedSet(r, lang)),
    nextTopic: after && after !== s ? topicSummary(after, lang) : null,
    syllabus: notesSyllabus[country] || null,
  };
}

// The short link a practice set page shows back to its notes page, or null.
export function notesLinkForSet(country, setSlug, lang) {
  const s = notesForSet(country, setSlug);
  return s ? { slug: s.slug, name: pick(s.name, lang) } : null;
}
