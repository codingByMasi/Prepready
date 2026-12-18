// Build time: the search-intent title and description of an exam guide, built only from the exam pack's own fields.
import { makeT } from '../shared/i18n/i18n.js';
import { examYear } from './examYears.js';
import { fitDescription, fitTitle, joinList, capFirst } from './seoFit.js';

// The totals the guide's pattern table shows: questions, marks and minutes, or null where the notice does not give them.
export function examTotals(exam) {
  const ownSum = exam.sections.every((s) => s.marks != null) ? exam.sections.reduce((n, s) => n + s.marks, 0) : null;
  const byQuestion = exam.questions != null && exam.marksPerQuestion != null ? exam.questions * exam.marksPerQuestion : null;
  return { questions: exam.questions ?? null, marks: exam.totalMarks ?? ownSum ?? byQuestion, minutes: exam.minutes || null };
}

// pack: the exam pack (for English fact labels); exam: the guide's page data; mocks: its mock numbers.
export function examSeo(pack, exam, mocks, lang) {
  const t = makeT(lang);
  const y = examYear(pack);
  const yy = y ? ` ${y.year}` : '';
  const hasSyl = exam.syllabus.length > 0;
  const extra = t(mocks.length ? 'seoFreeMock' : 'seoFreeSets');
  const key = !hasSyl ? 'seoExamTitleNoSyl' : (y && !y.syllabus ? 'seoExamTitlePattern' : 'seoExamTitleSyl');
  const { title, full } = fitTitle(t(key, { exam: exam.name, y: yy, extra }).split('\n'));

  const n = examTotals(exam);
  const facts = [n.questions && t('seoQuestions', { n: n.questions }), n.marks && t('seoMarks', { n: n.marks }), n.minutes && t('seoMinutes', { n: n.minutes })].filter(Boolean).join(', ');
  // A short marking label goes in the description; "no negative marking" stands alone, without the "negative marking:" lead.
  const short = pack.negative?.label?.en && pack.negative.label.en.length <= 32;
  const neg = !short ? '' : pack.negative.value === 0 ? exam.neg : t('seoNeg', { neg: exam.neg });
  const lead = facts ? `${t('seoExamLead', { exam: exam.name, y: yy })}: ${facts}` : t('seoExamLeadNoFacts', { exam: exam.name, y: yy });
  const label = (re) => (pack.facts || []).some((f) => re.test(f.label.en));
  const items = [hasSyl && t('seoCoverSyllabus'), label(/^Age/) && t('seoCoverAge'), label(/^Education/) && t('seoCoverEdu'), exam.pay.length > 0 && t('seoCoverPay')].filter(Boolean);
  const covers = items.length ? t('seoCovers', { items: lang === 'en' ? capFirst(joinList(items, t('seoAnd'))) : joinList(items, t('seoAnd')) }) : '';
  const tails = t(mocks.length ? 'seoExamTailMocks' : 'seoExamTailSets').split('\n');
  const stop = lang === 'hi' ? '।' : '.';
  const withNeg = neg ? `${lead}, ${neg}${stop}` : `${lead}${stop}`;
  const plain = `${lead}${stop}`;
  // Fullest first: pattern with marking, what the page covers, then the free practice line; shorter mixes after.
  const heads = [`${withNeg} ${covers}`, withNeg, `${plain} ${covers}`, plain];
  const description = fitDescription([...heads.flatMap((h) => tails.map((tail) => `${h} ${tail}`)), ...heads]);
  return { title, full, description };
}
