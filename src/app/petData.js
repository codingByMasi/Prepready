// Build time: the PET guide and 1000 m run checker pages of an exam whose physical standards entry gives its PET (RRB Group D):
// the standards and wording from the notice, its facts, the PET dates from the exam dates file, links and the FAQ.
import { examById } from '../content/catalog.js';
import { petExams, petFor, standardsFor } from '../content/standards.js';
import { datesFor } from '../content/examDates.js';
import { pick } from '../shared/i18n/i18n.js';
import { carryText, runText, timeText } from '../features/pet/petText.js';
import { pathFor } from './routes.js';
import { hasStudyPlan } from './studyPlanData.js';
import { checkerFaq, guideFaq } from './petFaq.js';

const iso = /^\d{4}-\d{2}-\d{2}$/;
const latest = (list) => list.filter((d) => iso.test(d || '')).sort().pop() || null;

// The guide and checker pages of every such exam in one language.
export const petRoutes = (country, lang) => petExams(country).flatMap(({ exam }) => [
  { kind: 'pet', country, lang, exam }, { kind: 'petChecker', country, lang, exam },
]);

// The PET guide's address for an exam, or null when it has none.
export const petLink = (country, exam, lang) => (petFor(country, exam) ? pathFor({ kind: 'pet', country, lang, exam }) : null);

// The PET row of the exam's current cycle in the dates file: { confirmed, value, source, checked }, or not announced when there is none.
function petDates(country, exam, entry, lang) {
  const file = datesFor(country);
  const cycle = file?.exams.find((x) => x.exam === exam)?.cycles.find((c) => c.current);
  const row = cycle?.rows.find((r) => r.stage === 'physical');
  return {
    confirmed: row?.status === 'confirmed',
    value: row?.value ? pick(row.value, lang) : null,
    source: row?.source || entry.source.url,
    checked: file?.lastChecked || standardsFor(country).lastChecked,
  };
}

// The sitemap date: the later of the standards file and the exam dates file (the page shows both).
export const petDate = (r) => (petFor(r.country, r.exam) ? latest([standardsFor(r.country)?.lastChecked, datesFor(r.country)?.lastChecked]) : null);

// Everything both pages show, in the page language.
function petBase(country, exam, lang) {
  const entry = petFor(country, exam);
  const e = examById(country, exam);
  if (!entry || !e) return null;
  const p = entry.pet;
  const at = (kind) => pathFor({ kind, country, lang, exam });
  const base = `/${country}/${lang}`;
  const d = {
    exam: { id: exam, name: pick(e.name, lang) },
    entryId: entry.id,
    year: p.noticeDate.slice(0, 4),
    source: { url: entry.source.url, ref: pick(entry.source.ref, lang) },
    lastChecked: standardsFor(country).lastChecked,
    std: { male: p.male, female: p.female },
    wording: p.wording,
    facts: p.facts.map((f) => ({ id: f.id, text: pick(f, lang), para: f.para })),
    after: { text: pick(p.after, lang), para: p.after.para },
    links: {
      guide: at('pet'), checker: at('petChecker'), exam: at('exam'),
      standards: `${base}/physical-standards/#${entry.id}`, dates: `${base}/exam-dates/#${exam}`,
      studyPlan: hasStudyPlan(country, exam) ? at('studyPlan') : null,
    },
  };
  return { ...d, dates: petDates(country, exam, entry, lang) };
}

// { seo, ...data } for the PET guide or the run checker, or null when the exam has no PET entry.
export function petPageData(r, t) {
  const d = petBase(r.country, r.exam, r.lang);
  if (!d) return null;
  const { male, female } = d.std;
  const vars = {
    exam: d.exam.name, year: ` ${d.year}`, ref: d.source.ref, mKg: male.carry.kg, fKg: female.carry.kg,
    mCarry: carryText(male.carry, t), fCarry: carryText(female.carry, t), mRun: timeText(male.run.seconds, t), fRun: timeText(female.run.seconds, t),
    mRunFull: runText(male.run, t), fRunFull: runText(female.run, t),
  };
  if (r.kind === 'pet') {
    return { seo: { title: t('petSeoTitle', vars), description: t('petSeoDesc', vars) }, ...d, faq: guideFaq(d, r.lang) };
  }
  return { seo: { title: t('petCkSeoTitle', vars), description: t('petCkSeoDesc', vars) }, ...d, faq: checkerFaq(d, r.lang) };
}

// For the "Your progress" box on the country home: each exam with a run checker, its name, address and run limits.
export const petProgressList = (country, lang) => petExams(country).map(({ exam, entry }) => ({
  exam, name: pick(examById(country, exam).name, lang), href: pathFor({ kind: 'petChecker', country, lang, exam }),
  limits: { male: entry.pet.male.run.seconds, female: entry.pet.female.run.seconds },
}));
