// Build time: lists every page and picks only the data each page needs (plus its title and description).
import { countries, examById, examsIn, setBySlug, setsForExam, setsIn } from '../content/catalog.js';
import { makeT, pick } from '../shared/i18n/i18n.js';
import { infoPages, mockNumbers, mocksFor, searchIndexUrl } from './routes.js';
import { dailyData, mockData, typingData } from './toolData.js';
import { marksData } from './marksData.js';
import { siteLangs } from '../content/countries.js';
import { datesData } from './datesData.js';
import { eligibilityData } from './eligibilityData.js';
import { physicalData } from './physicalData.js';
import { scienceIndexData, scienceTopicData } from './scienceData.js';
import { poolOf } from '../content/examGroups.js';
import { scienceIn } from '../content/science.js';
import { notesIndexData, notesLinkForSet, notesPages, notesTopicData } from './notesData.js';
import { notesIn } from '../content/notes.js';
import { awarenessIn } from '../content/awareness.js';
import { languageIn } from '../content/language.js';
import { pedagogyGuides, pedagogyIn } from '../content/pedagogy.js';
import { datesFor } from '../content/examDates.js';
import { eligibilityFor } from '../content/eligibility.js';
import { bankUrl } from './questionBank.js';
import { examGroupsFor } from './examGroupsData.js';
import { cutoffExams, cutoffIndexData } from './cutoffData.js';
import { weightageRoutes } from './weightageData.js';
import { weightageExams } from '../content/weightage.js';
import { hasStudyPlan, studyPlanRoutes } from './studyPlanData.js';
import { standardsData } from './standardsData.js';
import { calcExams } from '../content/calcExams.js';
import { stageLinks, stageRoutes, toolPageData } from './toolPageData.js';
import { petProgressList, petRoutes } from './petData.js';
import { caForExam, caPageData, caRoutes, hasCurrentAffairs } from './currentAffairsData.js';

// True when any of these notes is for this exam or an exam it borrows practice from.
const forPool = (e, list) => list.some((s) => poolOf(e).some((id) => s.exams.includes(id)));

export function allRoutes() {
  const list = [{ kind: 'world' }];
  for (const c of countries) {
    for (const lang of c.langs) {
      list.push({ kind: 'country', country: c.id, lang });
      list.push({ kind: 'practiceIndex', country: c.id, lang });
      list.push({ kind: 'daily', country: c.id, lang });
      list.push({ kind: 'marks', country: c.id, lang });
      list.push({ kind: 'typing', country: c.id, lang });
      list.push({ kind: 'mistakes', country: c.id, lang });
      list.push({ kind: 'saved', country: c.id, lang });
      list.push({ kind: 'search', country: c.id, lang });
      if (datesData(c.id, lang)) list.push({ kind: 'dates', country: c.id, lang });
      if (eligibilityData(c.id, lang)) list.push({ kind: 'eligibility', country: c.id, lang });
      if (physicalData(c.id, lang)) list.push({ kind: 'gdPhysical', country: c.id, lang });
      if (standardsData(c.id, lang)) list.push({ kind: 'standards', country: c.id, lang });
      // The normalisation explainer cites Indian exam boards only.
      if (c.id === 'in') list.push({ kind: 'normalisation', country: c.id, lang });
      if (cutoffIndexData(c.id, lang)) list.push({ kind: 'cutoffIndex', country: c.id, lang });
      for (const exam of cutoffExams(c.id)) list.push({ kind: 'cutoff', country: c.id, lang, exam });
      list.push(...weightageRoutes(c.id, lang));
      list.push(...studyPlanRoutes(c.id, lang), ...stageRoutes(c.id, lang), ...petRoutes(c.id, lang));
      if (scienceIn(c.id).length) list.push({ kind: 'scienceIndex', country: c.id, lang });
      for (const s of scienceIn(c.id)) list.push({ kind: 'scienceTopic', country: c.id, lang, topic: s.slug });
      if (notesPages(c.id).length) list.push({ kind: 'notesIndex', country: c.id, lang });
      for (const slug of notesPages(c.id)) list.push({ kind: 'notesTopic', country: c.id, lang, topic: slug });
      list.push(...caRoutes(c.id, lang));
      for (const e of examsIn(c.id)) {
        list.push({ kind: 'exam', country: c.id, lang, exam: e.id });
        for (const mock of mocksFor(e)) list.push({ kind: 'mock', country: c.id, lang, exam: e.id, mock });
      }
      for (const s of setsIn(c.id)) list.push({ kind: 'set', country: c.id, lang, set: s.slug });
    }
  }
  for (const lang of siteLangs) for (const page of infoPages) list.push({ kind: 'info', lang, page });
  for (const lang of siteLangs) list.push({ kind: 'offline', lang });
  return list;
}

// General awareness notes written for this one exam only (such as computer basics for NTPC), linked straight from its guide.
// Pedagogy notes on an exam guide: 'section' where the exam has the section (CTET), 'qualifier' where its posts need a CTET pass (KVS).
const pedNotesFor = (country, e) => (pedagogyIn(country).length && (pedagogyGuides[country] || []).includes(e.id) ? (forPool(e, pedagogyIn(country)) ? 'section' : 'qualifier') : null);
const gaOwnFor = (country, exam, lang) => awarenessIn(country).filter((s) => s.exams.length === 1 && s.exams[0] === exam).map((s) => ({ slug: s.slug, name: pick(s.name, lang) }));
const setSummary = (s, lang) => ({ slug: s.slug, title: pick(s.title, lang), subject: s.subject, level: s.level, count: s.questions.length });

const examSummary = (e, lang) => ({
  id: e.id, name: pick(e.name, lang), minutes: e.minutes, neg: pick(e.negative.label, lang), group: e.group, state: e.state || null,
  questions: e.totalQuestions ?? (e.sections.every((s) => s.questions > 0) ? e.sections.reduce((n, s) => n + s.questions, 0) : null), mock: mocksFor(e).length > 0,
});

const localFact = (f, lang) => ({ label: pick(f.label, lang), value: pick(f.value, lang), ref: pick(f.ref, lang), url: f.url });

const localExam = (e, lang) => ({
  ...examSummary(e, lang), fullName: pick(e.fullName, lang), marksPerQuestion: e.marksPerQuestion, totalMarks: e.totalMarks ?? null,
  facts: (e.facts || []).map((f) => localFact(f, lang)), notConfirmed: e.notConfirmed ? pick(e.notConfirmed, lang) : [],
  sections: e.sections.map((s) => ({ name: pick(s.name, lang), questions: s.questions, ...(s.marks != null && { marks: s.marks }) })),
  ...(e.mock === false && e.patternConfirmed !== false && { mockLater: true }),
  source: e.source, official: { name: pick(e.official.name, lang), url: e.official.url },
  lastChecked: e.lastChecked, intro: pick(e.intro, lang), prepTips: pick(e.prepTips, lang),
  syllabus: (e.syllabus || []).map((s) => ({ name: pick(s.name, lang), topics: pick(s.topics, lang) })), syllabusSource: e.syllabusSource || null,
  pay: (e.pay || []).map((f) => localFact(f, lang)),
  cycleNow: (e.cycleNow || []).map((f) => localFact(f, lang)),
  nextSteps: (e.nextSteps || []).map((x) => ({ path: x.path, label: pick(x.label, lang) })),
});

const localSet = (s, lang) => {
  const all = setsIn(s.country);
  const next = all[(all.indexOf(s) + 1) % all.length];
  return {
    ...setSummary(s, lang), intro: pick(s.intro, lang), lastChecked: s.lastChecked,
    exams: s.exams.map((id) => ({ id, name: pick(examById(s.country, id)?.name, lang) })),
    questions: s.questions.map((q) => ({ id: q.id, q: pick(q.q, lang), options: pick(q.options, lang), answer: q.answer, explain: pick(q.explain, lang) })),
    next: next && next !== s ? setSummary(next, lang) : null,
  };
};

// Which exam tools (dates, eligibility, marks calculator, cut-offs, topic weightage, study plan, physical standards) carry this exam; only those are linked from its guide.
const examTools = (country, id) => ({
  dates: Boolean(datesFor(country)?.exams.some((x) => x.exam === id)),
  eligibility: Boolean(eligibilityFor(country)?.cycles.some((x) => x.exam === id)),
  marks: calcExams(country).some((x) => x.id === id),
  cutoff: cutoffExams(country).includes(id),
  weightage: weightageExams(country).includes(id),
  studyPlan: hasStudyPlan(country, id),
  // The standards page anchor is the entry's own id (such as 'rrb-group-d-cen-09-2025'), or false.
  standards: standardsData(country, 'en')?.entries.find((e) => e.exams.some((x) => x.id === id))?.id || false,
});

// Returns { seo: { title, description }, ...data } or null if the page does not exist.
export function dataFor(r) {
  const t = makeT(r.lang || 'en');
  const lang = r.lang;
  switch (r.kind) {
    case 'world':
      return { seo: { title: t('worldSeoTitle'), description: t('worldSeoDesc') }, countries };
    case 'country':
      return {
        seo: { title: t('countrySeoTitle'), description: t('countrySeoDesc') },
        exams: examsIn(r.country).map((e) => examSummary(e, lang)), groups: examGroupsFor(r.country, lang), sets: setsIn(r.country).map((s) => setSummary(s, lang)), mocks: mockNumbers, science: scienceIn(r.country).length > 0, notes: notesIn(r.country).length > 0, gaNotes: awarenessIn(r.country).length > 0, langNotes: languageIn(r.country).length > 0, pedNotes: pedagogyIn(r.country).length > 0, ca: hasCurrentAffairs(r.country), pet: petProgressList(r.country, lang),
      };
    case 'practiceIndex':
      return { seo: { title: t('practiceSeoTitle'), description: t('practiceSeoDesc') }, sets: setsIn(r.country).map((s) => setSummary(s, lang)), science: scienceIn(r.country).length > 0, notes: notesIn(r.country).length > 0, gaNotes: awarenessIn(r.country).length > 0, langNotes: languageIn(r.country).length > 0, pedNotes: pedagogyIn(r.country).length > 0 };
    case 'exam': {
      const e = examById(r.country, r.exam);
      if (!e) return null;
      const name = pick(e.name, lang);
      return { seo: { title: t('examSeoTitle', { exam: name }), description: t('examSeoDesc', { exam: name }) }, exam: localExam(e, lang), sets: setsForExam(e).map((s) => setSummary(s, lang)), mocks: mocksFor(e), tools: examTools(r.country, e.id), science: forPool(e, scienceIn(r.country)), notes: forPool(e, notesIn(r.country)), gaNotes: forPool(e, awarenessIn(r.country)), langNotes: forPool(e, languageIn(r.country)), gaOwn: gaOwnFor(r.country, e.id, lang), pedNotes: pedNotesFor(r.country, e), ca: hasCurrentAffairs(r.country) && caForExam(e), stages: stageLinks(r.country, e.id, lang) };
    }
    case 'set': {
      const s = setBySlug(r.country, r.set);
      if (!s) return null;
      const title = pick(s.title, lang);
      return { seo: { title: t('setSeoTitle', { title }), description: t('setSeoDesc', { n: s.questions.length, topic: pick(s.topicName, lang) }) }, set: localSet(s, lang), notes: notesLinkForSet(r.country, s.slug, lang) };
    }
    case 'daily':
      return { seo: { title: t('dailySeoTitle'), description: t('dailySeoDesc') }, ...dailyData(r.country, lang) };
    case 'marks':
      return { seo: { title: t('marksSeoTitle'), description: t('marksSeoDesc') }, ...marksData(r.country, lang) };
    case 'mistakes':
      return { seo: { title: t('mistakesSeoTitle'), description: t('mistakesSeoDesc') }, bankUrl: bankUrl(r.country, lang) };
    case 'saved':
      return { seo: { title: t('savedSeoTitle'), description: t('savedSeoDesc') }, bankUrl: bankUrl(r.country, lang) };
    case 'offline':
      return { seo: { title: t('offlineTitle'), description: t('offlineSeoDesc') } };
    case 'search':
      return { seo: { title: t('searchSeoTitle'), description: t('searchSeoDesc') }, indexUrl: searchIndexUrl(r.country, lang), notes: notesPages(r.country).length > 0, science: scienceIn(r.country).length > 0 };
    case 'typing':
      return { seo: { title: t('typingSeoTitle'), description: t('typingSeoDesc') }, ...typingData() };
    case 'dates': {
      const d = datesData(r.country, lang);
      return d ? { seo: { title: t('datesSeoTitle'), description: t('datesSeoDesc') }, ...d } : null;
    }
    case 'eligibility': {
      const d = eligibilityData(r.country, lang);
      return d ? { seo: { title: t('eligSeoTitle'), description: t('eligSeoDesc') }, ...d } : null;
    }
    case 'gdPhysical': {
      const d = physicalData(r.country, lang);
      return d ? { seo: { title: t('physSeoTitle'), description: t('physSeoDesc') }, ...d } : null;
    }
    case 'scienceIndex': {
      const d = scienceIndexData(r.country, lang);
      return d ? { seo: { title: t('sciSeoTitle'), description: t('sciSeoDesc') }, ...d } : null;
    }
    case 'scienceTopic': {
      const d = scienceTopicData(r.country, r.topic, lang);
      if (!d) return null;
      const vars = { topic: d.topic.name, n: d.topic.count };
      return { seo: { title: t('sciTopicSeoTitle', vars), description: t('sciTopicSeoDesc', vars) }, ...d };
    }
    case 'notesIndex': {
      const d = notesIndexData(r.country, lang);
      return d ? { seo: { title: t('notesSeoTitle'), description: t('notesSeoDesc') }, ...d, ca: hasCurrentAffairs(r.country) } : null;
    }
    case 'notesTopic': {
      const d = notesTopicData(r.country, r.topic, lang);
      if (!d) return null;
      if (d.quiz) {
        const ga = { topic: d.topic.name, n: d.quiz.questions.length };
        const k = { awareness: 'ga', pedagogy: 'ped' }[d.topic.area] || 'lang';
        return { seo: { title: t(`${k}TopicSeoTitle`, ga), description: t(`${k}TopicSeoDesc`, ga) }, ...d };
      }
      const vars = { topic: d.topic.name, n: d.topic.examples.length };
      return { seo: { title: t('notesTopicSeoTitle', vars), description: t('notesTopicSeoDesc', vars) }, ...d };
    }
    case 'mock': {
      const m = mockNumbers.includes(r.mock) ? mockData(r.country, r.exam, r.mock, lang) : null;
      if (!m) return null;
      const vars = { exam: m.exam.name, n: r.mock };
      return { seo: { title: t('mockSeoTitle', vars), description: t('mockSeoDesc', { ...vars, q: m.count, min: m.minutes }) }, mock: m, mocks: mockNumbers };
    }
    case 'caHub': case 'caMonth': case 'caQuiz': case 'caDaily':
      return caPageData(r);
    case 'info': {
      const key = { about: 'about', 'how-we-check': 'how', privacy: 'privacy', contact: 'contact' }[r.page];
      return key ? { seo: { title: t(`${key}Title`), description: t(`${key}SeoDesc`) }, key } : null;
    }
    default: {
      const d = toolPageData(r, t);
      return d !== undefined ? d : { seo: { title: t('nfTitle'), description: t('nfText') } };
    }
  }
}
