// Build time: the breadcrumb trail of a page, from home to the page itself. The same list draws the visible trail and the BreadcrumbList data.
import { makeT } from '../shared/i18n/i18n.js';
import { pathFor } from './routes.js';
import { monthName } from './currentAffairsData.js';

// One-of-a-kind pages directly under the country home, with the words that name them.
const single = {
  practiceIndex: 'practiceTitle', daily: 'dailyTitle', marks: 'marksTitle', typing: 'typingTitle', dates: 'datesTitle',
  eligibility: 'eligTitle', gdPhysical: 'physTitle', scienceIndex: 'sciIndexShort', notesIndex: 'notesIndexShort',
  mistakes: 'mistakesTitle', search: 'searchTitle', standards: 'stdTitle', normalisation: 'normTitle', cutoffIndex: 'cutIndexShort',
};
const infoTitles = { about: 'aboutTitle', 'how-we-check': 'howTitle', privacy: 'privacyTitle', contact: 'contactTitle' };

// [{ name, href }] or [] for the home pages. The last item is the page itself.
export function crumbsFor(r, data) {
  const t = makeT(r.lang || 'en');
  const here = (name) => ({ name, href: pathFor(r) });
  if (r.kind === 'info') return [{ name: t('home'), href: '/' }, here(t(infoTitles[r.page]))];
  if (r.kind === 'offline') return [{ name: t('home'), href: '/' }, here(t('offlineTitle'))];
  if (!r.country || r.kind === 'country') return [];
  const home = { name: t('home'), href: pathFor({ kind: 'country', country: r.country, lang: r.lang }) };
  const under = (kind, key) => ({ name: t(key), href: pathFor({ kind, country: r.country, lang: r.lang }) });
  switch (r.kind) {
    case 'exam': return [home, here(data.exam.name)];
    case 'mock': return [home, { name: data.mock.exam.name, href: pathFor({ ...r, kind: 'exam' }) }, here(t('mockName', { n: r.mock }))];
    case 'set': return [home, under('practiceIndex', 'practiceTitle'), here(data.set.title)];
    case 'scienceTopic': return [home, under('scienceIndex', 'sciIndexShort'), here(data.topic.name)];
    case 'notesTopic': return [home, under('notesIndex', 'notesIndexShort'), here(data.topic.name)];
    case 'caHub': return [home, here(t('caHubTitle'))];
    case 'caDaily': return [home, under('caHub', 'caHubTitle'), here(t('caDailyCrumb'))];
    case 'caMonth': return [home, under('caHub', 'caHubTitle'), here(monthName(r.month, r.lang))];
    case 'caQuiz': return [home, under('caHub', 'caHubTitle'), { name: monthName(r.month, r.lang), href: pathFor({ ...r, kind: 'caMonth' }) }, here(t('caQuizCrumb'))];
    case 'saved': return [home, under('mistakes', 'mistakesTitle'), here(t('savedTitle'))];
    case 'weightage': return [home, { name: data.exam.name, href: pathFor({ ...r, kind: 'exam' }) }, here(t('wtCrumb'))];
    case 'studyPlan': return [home, { name: data.exam.name, href: pathFor({ ...r, kind: 'exam' }) }, here(t('spCrumb'))];
    case 'stage': case 'stagePractice': case 'stageMock': {
      const s = data.stage;
      const trail = [home, { name: s.examName, href: s.links.exam }];
      if (r.kind === 'stage') return [...trail, here(s.short)];
      return [...trail, { name: s.short, href: s.links.guide }, here(r.kind === 'stageMock' ? t('mockName', { n: r.mock }) : t('stgPracCrumb'))];
    }
    case 'cutoff': return [home, under('cutoffIndex', 'cutIndexShort'), here(t('cutTitle', { exam: data.exam.name }))];
    case 'pet': return [home, { name: data.exam.name, href: data.links.exam }, here(t('petCrumb'))];
    case 'petChecker': return [home, { name: data.exam.name, href: data.links.exam }, { name: t('petCrumb'), href: data.links.guide }, here(t('petCkCrumb'))];
    default: return single[r.kind] ? [home, here(t(single[r.kind]))] : [];
  }
}
