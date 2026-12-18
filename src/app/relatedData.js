// Build time: which exams use a practice set or notes page, related exams of an exam, and other sets on the same topic.
import { examsIn, setsIn } from '../content/catalog.js';
import { poolOf } from '../content/examGroups.js';
import { pick } from '../shared/i18n/i18n.js';

// Every exam whose practice pool takes material listed for these exam ids: the listed exams first, then the others in catalog order.
export function examsUsing(country, ids) {
  const all = examsIn(country);
  const direct = ids.map((id) => all.find((e) => e.id === id)).filter(Boolean);
  const others = all.filter((e) => !ids.includes(e.id) && poolOf(e).some((id) => ids.includes(id)));
  return [...direct, ...others];
}

// The exams a practice set serves: a set made for a later stage (RRB NTPC CBT 2) serves only the exam it names, because borrowing exams never take it.
export const setUsers = (country, s) => (s.stage ? examsUsing(country, s.exams).filter((e) => s.exams.includes(e.id)) : examsUsing(country, s.exams));

// Short exam-family words for a title ("SSC, RRB and police"), at most three, in a fixed order.
const groupOrder = ['ssc', 'railway', 'police', 'banking', 'defence', 'teaching', 'upsc', 'state'];
const familyOf = (e) => (/police/.test(e.id) && e.group === 'state' ? 'police' : e.group);
export function examFamilies(exams, max = 3) {
  const found = new Set(exams.map(familyOf));
  return groupOrder.filter((g) => found.has(g)).slice(0, max);
}

// Up to `max` exams as { id, name } links, plus how many more there are.
export function examLinks(exams, lang, max = 10) {
  return { list: exams.slice(0, max).map((e) => ({ id: e.id, name: pick(e.name, lang) })), more: Math.max(0, exams.length - max) };
}

// Other exams of the same state (state exams) or the same group, not this one, up to max.
export function relatedExams(country, exam, lang, max = 8) {
  const same = examsIn(country).filter((e) => e.id !== exam.id && (exam.group === 'state' ? e.state === exam.state : e.group === exam.group));
  return same.slice(0, max).map((e) => ({ id: e.id, name: pick(e.name, lang) }));
}

// Other practice sets on the same topic (set 1, set 2...), as { slug, title }.
export function sameTopicSets(country, set, lang) {
  return setsIn(country).filter((s) => s.topic === set.topic && s.slug !== set.slug).map((s) => ({ slug: s.slug, title: pick(s.title, lang) }));
}
