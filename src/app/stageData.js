// Build time: the pages of a later exam stage (RRB NTPC CBT 2): its guide (official pattern and how it differs from CBT 1), its practice sets by section and its mock test.
import { examById, setsForExam } from '../content/catalog.js';
import { stageBy, stagesIn, stagesOf } from '../content/stages.js';
import { pick } from '../shared/i18n/i18n.js';
import { pathFor } from './routes.js';
import { mockFromPack } from './toolData.js';
import { guideFaq, mockFaq, practiceFaq } from './stageFaq.js';

const iso = /^\d{4}-\d{2}-\d{2}$/;
const total = (list) => list.reduce((n, x) => n + x, 0);

// Every page of every stage of a country in one language: guide, practice and each mock.
export const stageRoutes = (country, lang) => stagesIn(country).flatMap((p) => {
  const base = { country, lang, exam: p.exam, stage: p.stage };
  return [{ kind: 'stage', ...base }, { kind: 'stagePractice', ...base }, ...p.mocks.map((mock) => ({ kind: 'stageMock', ...base, mock }))];
});

const at = (p, lang, kind, extra) => pathFor({ kind, country: p.country, lang, exam: p.exam, stage: p.stage, ...extra });

// Links to an exam's later stages, for its first-stage guide and study plan: [{ name, href, practice, mocks: [{ n, href }] }].
export const stageLinks = (country, exam, lang) => stagesOf(country, exam).map((p) => ({
  stage: p.stage, name: pick(p.name, lang), href: at(p, lang, 'stage'), practice: at(p, lang, 'stagePractice'),
  mocks: p.mocks.map((n) => ({ n, href: at(p, lang, 'stageMock', { mock: n }) })),
}));

// The sitemap date: the later of the stage pack and its practice sets.
export function stageDate(r) {
  const p = stageBy(r.country, r.exam, r.stage);
  if (!p) return null;
  const list = [p.lastChecked, ...(r.kind === 'stage' ? [] : setsForExam(p).map((s) => s.lastChecked))].filter((x) => iso.test(x || ''));
  return list.sort().pop() || null;
}

// What every page of the stage shows: names, time, marking, the official source and the links between its pages.
function stageSummary(p, lang) {
  const first = examById(p.country, p.exam);
  return {
    id: p.id, name: pick(p.name, lang), short: pick(p.short, lang), fullName: pick(p.fullName, lang), examName: pick(first.name, lang),
    minutes: p.minutes, pwbdMinutes: p.pwbdMinutes, marksPerQuestion: p.marksPerQuestion, neg: pick(p.negative.label, lang),
    questions: total(p.sections.map((s) => s.questions)), ref: pick(p.patternRef, lang),
    source: p.source, noticeDate: p.noticeDate, lastChecked: p.lastChecked,
    links: {
      exam: pathFor({ kind: 'exam', country: p.country, lang, exam: p.exam }), guide: at(p, lang, 'stage'), practice: at(p, lang, 'stagePractice'),
      mocks: p.mocks.map((n) => ({ n, href: at(p, lang, 'stageMock', { mock: n }) })),
    },
  };
}

const localSections = (p, lang) => p.sections.map((s) => ({ name: pick(s.name, lang), questions: s.questions }));

function guideData(p, lang) {
  const stage = stageSummary(p, lang);
  const sections = localSections(p, lang);
  const c = p.cbt1;
  const d = {
    stage, sections,
    // CBT 1 beside CBT 2, both as the same notice gives them.
    compare: {
      first: pick(c.short, lang), ref1: pick(c.ref, lang), ref2: stage.ref,
      rows: sections.map((s, i) => ({ name: s.name, n: [c.questions[i], s.questions] })),
      total: [total(c.questions), stage.questions], minutes: [c.minutes, p.minutes], neg: [pick(c.negative, lang), stage.neg],
    },
    facts: p.facts.map((f) => ({ label: pick(f.label, lang), value: pick(f.value, lang), ref: pick(f.ref, lang), url: f.url })),
    notConfirmed: pick(p.notConfirmed, lang), intro: pick(p.intro, lang), prepTips: pick(p.prepTips, lang),
    syllabus: p.syllabus.map((s) => ({ name: pick(s.name, lang), topics: pick(s.topics, lang) })),
    practiceCount: setsForExam(p).reduce((n, s) => n + s.questions.length, 0),
  };
  return { ...d, faq: guideFaq(d, lang) };
}

// The stage's sets under the section they practise, in the order of the official pattern.
function practiceData(p, lang) {
  const sets = setsForExam(p);
  const groups = p.sections.map((sec) => {
    const own = sets.filter((s) => (sec.bank || [sec.subject]).includes(s.subject));
    return {
      name: pick(sec.name, lang), questions: sec.questions, count: own.reduce((n, s) => n + s.questions.length, 0),
      sets: own.map((s) => ({ slug: s.slug, title: pick(s.title, lang), subject: s.subject, level: s.level, count: s.questions.length })),
    };
  });
  const d = { stage: stageSummary(p, lang), sections: localSections(p, lang), groups };
  return { ...d, faq: practiceFaq(d, lang) };
}

function mockPageData(p, n, lang) {
  if (!p.mocks.includes(n)) return null;
  const stage = stageSummary(p, lang);
  const d = {
    stage, mock: mockFromPack(p, n, lang), mocks: p.mocks,
    // The mock page builds its links from these: this stage's mock address and no marks calculator (it covers first stages only).
    mockBase: `${at(p, lang, 'stage')}mock-`, marks: false, pwbd: { min: p.pwbdMinutes, std: p.minutes },
  };
  return { ...d, faq: mockFaq(d, lang) };
}

// { seo, ...data } for a stage page, or null when the stage (or that mock) does not exist.
export function stagePageData(r, t) {
  const p = stageBy(r.country, r.exam, r.stage);
  if (!p) return null;
  const vars = { name: pick(p.name, r.lang), q: total(p.sections.map((s) => s.questions)), min: p.minutes, neg: pick(p.negative.label, r.lang) };
  if (r.kind === 'stage') return { seo: { title: t('stgSeoTitle', vars), description: t('stgSeoDesc', vars) }, ...guideData(p, r.lang) };
  if (r.kind === 'stagePractice') {
    const d = practiceData(p, r.lang);
    const n = d.groups.reduce((k, g) => k + g.count, 0);
    return { seo: { title: t('stgPracSeoTitle', vars), description: t('stgPracSeoDesc', { ...vars, n }) }, ...d };
  }
  const d = mockPageData(p, r.mock, r.lang);
  return d && { seo: { title: t('stgMockSeoTitle', { ...vars, n: r.mock }), description: t('stgMockSeoDesc', { ...vars, n: r.mock }) }, ...d };
}
