// Build time: the ordered pages of each exam section for the study plan: each topic's notes first, then its practice sets from easy to hard.
// RRB Group D follows its official topic map (src/content/weightage/in.js); other exams follow the order of our practice list.
import { setBySlug, setsForExam } from '../content/catalog.js';
import { poolOf } from '../content/examGroups.js';
import { notesIn } from '../content/notes.js';
import { awarenessIn } from '../content/awareness.js';
import { languageIn } from '../content/language.js';
import { scienceIn } from '../content/science.js';
import { weightageEntry } from '../content/weightage.js';
import { pick } from '../shared/i18n/i18n.js';
import { pathFor } from './routes.js';

// Every notes-type page of a country with the subject it serves: maths and reasoning notes, general awareness, English, Hindi and science.
function pagesOf(country) {
  return [
    ...notesIn(country).map((p) => ({ p, subject: p.area, kind: 'notesTopic' })),
    ...awarenessIn(country).map((p) => ({ p, subject: 'awareness', kind: 'notesTopic' })),
    ...languageIn(country).map((p) => ({ p, subject: p.area, kind: 'notesTopic' })),
    ...scienceIn(country).map((p) => ({ p, subject: 'science', kind: 'scienceTopic' })),
  ];
}

// One section's pages as plan items, grouped by topic: [[{ links: [{ href, name, kind }] }, ...], ...]; { soon: name } is a syllabus topic we have no page for.
// bank: the subjects whose sets and notes count for this section. used: pages already given to an earlier section or topic.
function sectionItems(e, bank, lang, used) {
  const country = e.country;
  const pool = poolOf(e);
  const forExam = (x) => pool.some((id) => x.exams.includes(id));
  const setLink = (s) => ({ href: pathFor({ kind: 'set', country, lang, set: s.slug }), name: pick(s.title, lang), kind: 'set' });
  const pageLink = ({ p, kind }) => ({ href: pathFor({ kind, country, lang, topic: p.slug }), name: pick(p.name, lang), kind: 'notes' });
  const examSets = setsForExam(e);
  const sets = examSets.filter((s) => bank.includes(s.subject));
  const pages = pagesOf(country).filter((x) => bank.includes(x.subject) && forExam(x.p));
  const take = (key, link) => (used.has(key) ? [] : (used.add(key), [{ links: [link] }]));
  const takeSet = (s) => take(`set:${s.slug}`, setLink(s));
  const takePage = (x) => take(`page:${x.p.slug}`, pageLink(x));
  // A topic of our practice list: the pages written for its sets, then all its sets (easy to hard, as the catalog sorts them).
  // from: the sets to look in; the official topic map may place a set under another subject (clock and calendar under maths).
  const topicGroup = (topic, from = sets) => {
    const group = from.filter((s) => s.topic === topic);
    return [...pages.filter((x) => x.p.related.some((r) => group.some((s) => s.slug === r))).flatMap(takePage), ...group.flatMap(takeSet)];
  };
  const groups = [];
  // RRB Group D: the official syllabus order, topic by topic; a topic with no page of ours shows "coming soon".
  for (const subject of bank) {
    for (const topic of weightageEntry(country, e.id)?.sections.find((s) => s.subject === subject)?.topics || []) {
      if (!topic.links.length) { groups.push([{ soon: pick(topic.name, lang) }]); continue; }
      const items = topic.links.flatMap((l) => {
        if (l.kind === 'set') return topicGroup(setBySlug(country, l.set).topic, examSets);
        const x = pages.find((y) => y.p.slug === l.topic);
        return x ? takePage(x) : [];
      });
      if (items.length) groups.push(items);
    }
  }
  // Then every other topic of our practice list, and pages with no sets of their own, taking turns.
  const rest = [...new Set(sets.map((s) => s.topic))].map((tp) => topicGroup(tp)).filter((g) => g.length);
  const loose = pages.flatMap(takePage).map((x) => [x]);
  for (let i = 0; i < Math.max(rest.length, loose.length); i += 1) groups.push(...[rest[i], loose[i]].filter(Boolean));
  return groups;
}

// Two subjects that share a section (general awareness with science) take turns, topic by topic, instead of one after the other.
const takeTurns = (lists) => {
  const out = [];
  for (let i = 0; i < Math.max(...lists.map((l) => l.length)); i += 1) for (const l of lists) if (l[i]) out.push(...l[i]);
  return out;
};

// Positions of the practice sets in a list of items: these come round again once a section has used all its pages.
const setPositions = (items) => items.map((x, i) => (x.links?.some((l) => l.kind === 'set') ? i : -1)).filter((i) => i >= 0);

// A section where the candidate answers in one language of their choice: one English and one Hindi page side by side.
function choiceItems(e, section, lang, used) {
  const lists = section.choices.map((c) => sectionItems(e, c.bank, lang, used).flat());
  const n = Math.max(...lists.map((l) => l.length));
  return Array.from({ length: n }, (x, i) => ({ links: lists.flatMap((l) => l[i]?.links || []), choice: true }));
}

// [{ subject, name, questions, items, again }] for an exam pack in the page language.
export function planSections(e, lang) {
  const used = new Set();
  return e.sections.map((s) => {
    let items;
    if (s.choices) items = choiceItems(e, s, lang, used);
    else {
      const bank = s.bank || [s.subject];
      items = bank.length > 1 ? takeTurns(bank.map((b) => sectionItems(e, [b], lang, used))) : sectionItems(e, bank, lang, used).flat();
    }
    return { subject: s.subject, name: pick(s.name, lang), questions: s.questions, items, again: setPositions(items) };
  });
}
