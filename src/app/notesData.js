// Build time: the notes index and topic pages (maths, reasoning, general awareness, English and Hindi) for one country in the page language.
import { examById, setBySlug } from '../content/catalog.js';
import { notesForSet, notesIn, notesSyllabus, notesTopic } from '../content/notes.js';
import { awarenessForSet, awarenessIn } from '../content/awareness.js';
import { languageForSet, languageIn } from '../content/language.js';
import { awarenessSummary, awarenessTopicData } from './awarenessData.js';
import { pick } from '../shared/i18n/i18n.js';

const topicSummary = (s, lang) => ({ slug: s.slug, area: s.area, name: pick(s.name, lang), summary: pick(s.summary, lang) });

const relatedSet = (s, lang) => ({ slug: s.slug, title: pick(s.title, lang), subject: s.subject, level: s.level, count: s.questions.length });

// The worked examples go to the page without their machine checks.
const example = (e, lang) => ({ id: e.id, question: pick(e.question, lang), steps: pick(e.steps, lang), answer: pick(e.answer, lang) });

// Every notes page slug of a country: maths and reasoning first, then general awareness, then English and Hindi.
export const notesPages = (country) => [...notesIn(country), ...awarenessIn(country), ...languageIn(country)].map((s) => s.slug);

export function notesIndexData(country, lang) {
  const topics = [...notesIn(country).map((s) => topicSummary(s, lang)), ...[...awarenessIn(country), ...languageIn(country)].map((s) => awarenessSummary(s, lang))];
  if (!topics.length) return null;
  return { topics, syllabus: notesSyllabus[country] || null };
}

export function notesTopicData(country, slug, lang) {
  const s = notesTopic(country, slug);
  if (!s) return awarenessTopicData(country, slug, lang);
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

// The short link a practice set page shows back to its notes page, or null; area says which kind of notes it is.
export function notesLinkForSet(country, setSlug, lang) {
  const s = notesForSet(country, setSlug) || awarenessForSet(country, setSlug) || languageForSet(country, setSlug);
  return s ? { slug: s.slug, name: pick(s.name, lang), area: s.area } : null;
}
