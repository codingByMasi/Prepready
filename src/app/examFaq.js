// Build time: the short FAQ of an exam guide, written only from the exam pack's own fields (pattern, marking, age, education, syllabus source, date checked).
import { makeT } from '../shared/i18n/i18n.js';
import { showDate } from '../shared/lib/dates.js';
import { examTotals } from './seoExam.js';

const endStop = (s, lang) => (/[.।?!)]$/.test(s.trim()) ? s.trim() : `${s.trim()}${lang === 'hi' ? '।' : '.'}`);

// pack: the exam pack; exam: the guide's page data in the page language; mocks: its mock numbers. Returns [{ q, a }].
export function examFaq(pack, exam, mocks, lang) {
  const t = makeT(lang);
  const name = exam.name;
  const out = [];
  const n = examTotals(exam);
  if (n.questions && n.minutes) {
    const facts = [t('seoQuestions', { n: n.questions }), n.marks && t('seoMarks', { n: n.marks }), t('seoMinutes', { n: n.minutes })].filter(Boolean).join(', ');
    const sections = exam.sections.map((s) => (s.questions != null ? `${s.name} (${s.questions})` : s.name)).join(', ');
    out.push({ q: t('faqPatternQ', { exam: name }), a: t('faqPatternA', { facts, sections }) });
  }
  out.push({ q: t('faqNegQ', { exam: name }), a: t('faqNegA', { neg: exam.neg, source: exam.source.name }) });
  // Age and education come from the pack's fact list; English labels say which fact is which.
  const fact = (re) => (pack.facts || []).findIndex((f) => re.test(f.label.en));
  for (const [re, key] of [[/^Age/, 'faqAgeQ'], [/^Education/, 'faqEduQ']]) {
    const i = fact(re);
    if (i < 0) continue;
    const f = exam.facts[i];
    out.push({ q: t(key, { exam: name }), a: `${endStop(f.value, lang)} ${t('faqSource', { ref: f.ref })}` });
  }
  if (exam.syllabus.length) {
    const source = (exam.syllabusSource || exam.source).name;
    out.push({ q: t('faqSylQ', { exam: name }), a: t('faqSylA', { source, k: exam.syllabus.length, names: exam.syllabus.map((s) => s.name).join(', ') }) });
  }
  out.push({ q: t('faqMockQ', { exam: name }), a: mocks.length ? t('faqMockYes', { n: mocks.length }) : t(exam.mockLater ? 'examNoMockYet' : 'examNoMockUnconfirmed') });
  out.push({ q: t('faqCheckedQ', { exam: name }), a: t('faqCheckedA', { date: showDate(exam.lastChecked, lang), source: exam.source.name, official: exam.official.name }) });
  return out;
}
