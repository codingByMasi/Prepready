// Build time: the general science index and topic pages for one country in the page language.
import { examById, setBySlug } from '../content/catalog.js';
import { scienceIn, scienceQuizSlug, scienceSyllabus, scienceTopic } from '../content/science.js';
import { pick } from '../shared/i18n/i18n.js';

const topicSummary = (s, lang) => ({ slug: s.slug, area: s.area, name: pick(s.name, lang), summary: pick(s.summary, lang), count: s.questions.length });

const relatedSet = (s, lang) => ({ slug: s.slug, title: pick(s.title, lang), subject: s.subject, level: s.level, count: s.questions.length });

export function scienceIndexData(country, lang) {
  const list = scienceIn(country);
  if (!list.length) return null;
  return { topics: list.map((s) => topicSummary(s, lang)), syllabus: scienceSyllabus[country] || null };
}

export function scienceTopicData(country, slug, lang) {
  const s = scienceTopic(country, slug);
  if (!s) return null;
  const list = scienceIn(country);
  const after = list[(list.indexOf(s) + 1) % list.length];
  const related = s.related.map((r) => setBySlug(country, r)).filter(Boolean).map((r) => relatedSet(r, lang));
  return {
    topic: {
      ...topicSummary(s, lang), lastChecked: s.lastChecked, sources: s.sources,
      notes: pick(s.notes, lang), facts: pick(s.facts, lang), syllabusNote: s.syllabusNote ? pick(s.syllabusNote, lang) : null,
      exams: s.exams.map((id) => ({ id, name: pick(examById(country, id)?.name, lang) })),
    },
    // The quiz uses the shared practice engine, so it gets the same shape as a practice set.
    quiz: {
      slug: scienceQuizSlug(s.slug), title: pick(s.name, lang),
      questions: s.questions.map((q) => ({ id: q.id, q: pick(q.q, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explain, lang) })),
      next: related[0] || null,
    },
    related,
    nextTopic: after && after !== s ? topicSummary(after, lang) : null,
    syllabus: scienceSyllabus[country] || null,
  };
}
