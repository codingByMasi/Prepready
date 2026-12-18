// Build time: the study plan page of an exam: its guide, the pages the plan maker can use, its mock tests and the FAQ built from the default plan.
import { examById } from '../content/catalog.js';
import { studyPlanEntry, studyPlanExams, studyPlansFor } from '../content/studyPlans.js';
import { weightageEntry } from '../content/weightage.js';
import { physicalFor } from '../content/physical.js';
import { petFor } from '../content/standards.js';
import { makeT, pick } from '../shared/i18n/i18n.js';
import { buildPlan, DEFAULT_CHOICE, DAY_OPTIONS, HOUR_OPTIONS } from '../features/studyPlan/buildPlan.js';
import { mocksFor, pathFor } from './routes.js';
import { planSections } from './studyPlanQueue.js';
import { joinList } from './seoFit.js';

const iso = /^\d{4}-\d{2}-\d{2}$/;

// The plan maker's input: sections with their pages, the mocks that exist, and the revision pages.
export function planInput(e, lang) {
  const at = (kind, extra) => pathFor({ kind, country: e.country, lang, ...extra });
  return {
    sections: planSections(e, lang).map(({ name, questions, items, again }) => ({ name, questions, items, again })),
    mocks: mocksFor(e).map((n) => ({ n, href: at('mock', { exam: e.id, mock: n }) })),
    fixed: { daily: at('daily'), mistakes: at('mistakes'), saved: at('saved') },
  };
}

// Short questions and answers built only from the exam pack and the plans this page makes. The same text goes in the FAQPage data.
function planFaq(d, input, lang) {
  const t = makeT(lang);
  const and = t('seoAnd');
  const exam = d.exam.name;
  const plan = buildPlan(input, DEFAULT_CHOICE);
  const split = joinList(input.sections.map((s) => t('spFaqSection', { name: s.name, n: s.questions })), and);
  const minutes = joinList(plan.split.map((s) => t('spFaqMinutes', { name: s.name, min: s.minutes })), and);
  const short = buildPlan(input, { days: DAY_OPTIONS[0], hours: HOUR_OPTIONS[0] });
  const long = buildPlan(input, { days: DAY_OPTIONS[DAY_OPTIONS.length - 1], hours: HOUR_OPTIONS[HOUR_OPTIONS.length - 1] });
  const range = { d1: short.days, h1: short.hours, d2: long.days, h2: long.hours };
  const mockA = input.mocks.length
    ? t(input.mocks.length < plan.mockDays.length ? 'spFaqMockAShort' : 'spFaqMockA', { days: joinList(plan.mockDays.map(String), and), n: input.mocks.length, exam, plan: DEFAULT_CHOICE.days })
    : t('spFaqMockNone', { exam });
  return [
    { q: t('spFaqSplitQ', { exam }), a: t('spFaqSplitA', { split, total: d.exam.questions, source: d.source.name, hours: DEFAULT_CHOICE.hours, minutes }) },
    { q: t('spFaqMockQ', { exam }), a: mockA },
    { q: t('spFaqDaysQ', { exam, d1: short.days }), a: t(long.covered < long.total ? 'spFaqDaysAPart' : 'spFaqDaysA', { exam, ...range, a: short.covered, b: long.covered, total: short.total }) },
    { q: t('spFaqOrderQ', { exam }), a: d.topicMap ? t('spFaqOrderMap', { source: d.topicMap }) : t('spFaqOrderOwn', { exam }) },
    { q: t('spFaqSaveQ'), a: t('spFaqSaveA') },
  ];
}

// The sitemap date: the later of the study plan file and the exam pack (its section counts set the time split).
export function studyPlanDate(country, exam) {
  const list = [studyPlansFor(country)?.lastChecked, examById(country, exam)?.lastChecked].filter((x) => iso.test(x || ''));
  return list.sort().pop() || null;
}

// { exam, source, guide, plan, faq, ... } in the page language, or null when the exam has no study plan page.
export function studyPlanData(country, exam, lang) {
  const entry = studyPlanEntry(country, exam);
  const e = examById(country, exam);
  if (!entry || !e) return null;
  const input = planInput(e, lang);
  const map = weightageEntry(country, exam);
  const d = {
    lastChecked: studyPlanDate(country, exam),
    exam: { id: e.id, name: pick(e.name, lang), minutes: e.minutes, questions: e.sections.reduce((n, s) => n + s.questions, 0), neg: pick(e.negative.label, lang), mocks: input.mocks.length },
    source: { name: e.source.name, url: e.source.url },
    topicMap: map ? pick(map.source.name, lang) : null,
    physical: exam === 'ssc-gd' && Boolean(physicalFor(country)),
    // The exam's PET guide, where it has one (RRB Group D): the physical stage after the CBT that this plan covers.
    pet: petFor(country, exam) ? pathFor({ kind: 'pet', country, lang, exam }) : null,
    guide: pick(entry.guide, lang),
    options: { days: DAY_OPTIONS, hours: HOUR_OPTIONS, start: DEFAULT_CHOICE },
    plan: input,
  };
  return { ...d, faq: planFaq(d, input, lang) };
}

export const hasStudyPlan = (country, exam) => studyPlanExams(country).includes(exam);

// The study plan pages of a country in one language.
export const studyPlanRoutes = (country, lang) => studyPlanExams(country).map((exam) => ({ kind: 'studyPlan', country, lang, exam }));
