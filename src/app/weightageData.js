// Build time: the topic weightage page of an exam: its official sections with question counts, the syllabus topics with links to our practice, the study order and the FAQ.
import { examById, setBySlug } from '../content/catalog.js';
import { weightageEntry, weightageExams, weightageFor } from '../content/weightage.js';
import { scienceTopic } from '../content/science.js';
import { notesTopic } from '../content/notes.js';
import { awarenessTopic } from '../content/awareness.js';
import { makeT, pick } from '../shared/i18n/i18n.js';
import { pathFor } from './routes.js';
import { hasCurrentAffairs } from './currentAffairsData.js';
import { joinList } from './seoFit.js';
import { studyPlanExams } from '../content/studyPlans.js';

// The page a topic link points to, or null when that page does not exist (a test makes sure that never happens).
export function linkTarget(country, l, lang) {
  const at = (kind, extra) => pathFor({ kind, country, lang, ...extra });
  if (l.kind === 'set') {
    const s = setBySlug(country, l.set);
    return s && { href: at('set', { set: l.set }), name: pick(s.title, lang), kind: 'set' };
  }
  if (l.kind === 'scienceTopic') {
    const s = scienceTopic(country, l.topic);
    return s && { href: at('scienceTopic', { topic: l.topic }), name: pick(s.name, lang), kind: 'notes' };
  }
  if (l.kind === 'notesTopic') {
    const s = notesTopic(country, l.topic) || awarenessTopic(country, l.topic);
    return s && { href: at('notesTopic', { topic: l.topic }), name: pick(s.name, lang), kind: 'notes' };
  }
  return null;
}

// Sections with the same number of questions share a place: [{ questions, names }], most questions first.
export function studyOrder(sections) {
  const counts = [...new Set(sections.map((s) => s.questions))].filter((n) => n != null).sort((a, b) => b - a);
  return counts.map((n) => ({ questions: n, names: sections.filter((s) => s.questions === n).map((s) => s.name) }));
}

// Each place of the study order as one line in the page language, used by both the list and the FAQ so they always say the same.
function orderText(order, lang) {
  const t = makeT(lang);
  return order.map((o) => ({ ...o, text: t(o.names.length > 1 ? 'wtOrderItemMany' : 'wtOrderItemOne', { names: joinList(o.names, t('seoAnd')), n: o.questions }) }));
}

// Short questions and answers built only from the facts shown on the page. The same text goes in the FAQPage data.
function weightageFaq(d, lang) {
  const t = makeT(lang);
  const and = t('seoAnd');
  const exam = d.exam.name;
  const split = joinList(d.sections.map((s) => t('wtFaqSection', { name: s.name, n: s.questions })), and);
  const order = d.order.map((o, i) => `${i + 1}. ${o.text}`).join(' ');
  const topics = joinList(d.sections.map((s) => t('wtFaqTopics', { name: s.name, n: s.topics.length })), and);
  return [
    { q: t('wtFaqSplitQ', { exam }), a: `${t('wtFaqSplitA', { split, total: d.total.questions, marks: d.total.marks, source: d.source.name })}${d.indicative ? ` ${t('wtIndicative')}` : ''}` },
    { q: t('wtFaqTopicQ', { exam }), a: t('wtFaqTopicA') },
    { q: t('wtFaqOrderQ', { exam }), a: `${order} ${t('wtOrderNote')}` },
    { q: t('wtFaqSylQ', { exam }), a: t('wtFaqSylA', { source: d.source.name, topics }) },
  ];
}

// { exam, source, sections, total, order, ... } in the page language, or null when the exam has no weightage page.
export function weightageData(country, exam, lang) {
  const w = weightageEntry(country, exam);
  const e = examById(country, exam);
  if (!w || !e) return null;
  const packSection = (subject) => e.sections.find((s) => s.subject === subject);
  const sections = w.sections.map((s) => {
    const p = packSection(s.subject);
    return {
      subject: s.subject, name: pick(p.name, lang), questions: p.questions, marks: p.marks ?? (p.questions == null ? null : p.questions * e.marksPerQuestion),
      topics: s.topics.map((x) => ({ name: pick(x.name, lang), perShift: x.perShift, links: x.links.map((l) => linkTarget(country, l, lang)).filter(Boolean) })),
    };
  });
  const sum = (k) => sections.reduce((n, s) => n + (s[k] ?? 0), 0);
  const d = {
    lastChecked: weightageDate(country),
    exam: { id: e.id, name: pick(e.name, lang), minutes: e.minutes, neg: pick(e.negative.label, lang) },
    source: { name: pick(w.source.name, lang), url: w.source.url }, indicative: Boolean(w.indicative),
    sections, total: { questions: sum('questions'), marks: sum('marks') }, order: orderText(studyOrder(sections), lang),
    ca: hasCurrentAffairs(country) && sections.some((s) => s.subject === 'awareness'),
    studyPlan: studyPlanExams(country).includes(exam),
  };
  return { ...d, faq: weightageFaq(d, lang) };
}

// The sitemap date of an exam's weightage page: the topic map file's own date.
export const weightageDate = (country) => weightageFor(country)?.lastChecked || null;

// The weightage pages of a country in one language.
export const weightageRoutes = (country, lang) => weightageExams(country).map((exam) => ({ kind: 'weightage', country, lang, exam }));
