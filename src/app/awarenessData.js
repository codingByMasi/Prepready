// Build time: one quiz notes page (general awareness, English, Hindi or pedagogy: notes, key facts, a 15-question quiz and related sets) in the page language.
import { examById, setBySlug } from '../content/catalog.js';
import { awarenessIn, awarenessQuizSlug, awarenessSyllabus, awarenessTopic } from '../content/awareness.js';
import { languageIn, languageSyllabus, languageTopic } from '../content/language.js';
import { pedagogyIn, pedagogySyllabus, pedagogyTopic } from '../content/pedagogy.js';
import { pick } from '../shared/i18n/i18n.js';

export const awarenessSummary = (s, lang) => ({ slug: s.slug, area: s.area, name: pick(s.name, lang), summary: pick(s.summary, lang), count: s.questions.length });

const relatedSet = (s, lang) => ({ slug: s.slug, title: pick(s.title, lang), subject: s.subject, level: s.level, count: s.questions.length });

const question = (q, lang) => ({ id: q.id, q: pick(q.q, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explain, lang) });

// Finds a quiz notes topic and the list it belongs to: general awareness, pedagogy, or the language pages of the same area (English or Hindi).
function findTopic(country, slug) {
  const ga = awarenessTopic(country, slug);
  if (ga) return { s: ga, list: awarenessIn(country), syllabus: awarenessSyllabus[country] || [] };
  const ped = pedagogyTopic(country, slug);
  if (ped) return { s: ped, list: pedagogyIn(country), syllabus: pedagogySyllabus[country] || [] };
  const s = languageTopic(country, slug);
  if (!s) return null;
  return { s, list: languageIn(country).filter((t) => t.area === s.area), syllabus: languageSyllabus[country] || [] };
}

export function awarenessTopicData(country, slug, lang) {
  const found = findTopic(country, slug);
  if (!found) return null;
  const { s, list, syllabus } = found;
  const after = list[(list.indexOf(s) + 1) % list.length];
  const related = s.related.map((r) => setBySlug(country, r)).filter(Boolean).map((r) => relatedSet(r, lang));
  return {
    topic: {
      ...awarenessSummary(s, lang), lastChecked: s.lastChecked, sources: s.sources, syllabusItem: pick(s.syllabusItem, lang),
      notes: pick(s.notes, lang), facts: pick(s.facts, lang),
      exams: s.exams.map((id) => ({ id, name: pick(examById(country, id)?.name, lang) })),
    },
    // The quiz uses the shared practice engine, so it gets the same shape as a practice set.
    quiz: { slug: awarenessQuizSlug(s.slug), title: pick(s.name, lang), questions: s.questions.map((q) => question(q, lang)), next: related[0] || null },
    related,
    nextTopic: after && after !== s ? awarenessSummary(after, lang) : null,
    // Only the notices of the exams this page is for, so a page written for NTPC alone does not show the Group D notice.
    syllabus: syllabus.filter((n) => s.exams.includes(n.exam)).map((n) => ({ ...n, exam: pick(examById(country, n.exam)?.name, lang) })),
  };
}
