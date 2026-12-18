// Build time: the SEO additions to a page's data: breadcrumb trail, exam FAQ, "Related" links and the full "Useful for" exam list.
import { examById, setBySlug } from '../content/catalog.js';
import { makeT } from '../shared/i18n/i18n.js';
import { crumbsFor } from './crumbsData.js';
import { examFaq } from './examFaq.js';
import { pathFor } from './routes.js';
import { examLinks, examsUsing, relatedExams, sameTopicSets, setUsers } from './relatedData.js';
import { cutoffExams } from './cutoffData.js';
import { stageLinks } from './stageData.js';

const examLink = (r, e) => ({ href: pathFor({ kind: 'exam', country: r.country, lang: r.lang, exam: e.id }), name: e.name });
const page = (r, kind, name) => ({ href: pathFor({ kind, country: r.country, lang: r.lang }), name });

// Links to the free tools, for the "Related" block. own: the exam guide's tools ({ marks, cutoff, ca } from its data, name), so a guide
// links its own cut-off page, the marks calculator and current affairs only when they cover this exam.
function toolLinks(r, t, own = {}) {
  const cutoffs = cutoffExams(r.country).length > 0;
  return [
    own.cutoff && { href: pathFor({ kind: 'cutoff', country: r.country, lang: r.lang, exam: r.exam }), name: t('cutTitle', { exam: own.name }) },
    page(r, 'daily', t('dailyTitle')), own.marks && page(r, 'marks', t('marksTitle')),
    cutoffs && !own.cutoff && page(r, 'cutoffIndex', t('cutIndexTitle')),
    own.ca && page(r, 'caHub', t('caHubTitle')),
    page(r, 'typing', t('typingTitle')), page(r, 'practiceIndex', t('relPracticeAll')), page(r, 'notesIndex', t('relNotesAll')),
  ].filter(Boolean);
}

// "Useful for" on sets and notes: every exam whose practice uses this material, the first 10 as links.
function usefulFor(r, ids, users = examsUsing(r.country, ids)) {
  const { list, more } = examLinks(users, r.lang, 10);
  return { links: list.map((e) => examLink(r, e)), more };
}

// r: the route; data: the page data; heading: the page's chosen title (the H1 of guides and mocks).
export function pageExtras(r, data, heading) {
  const t = makeT(r.lang || 'en');
  const out = { crumbs: crumbsFor(r, data) };
  switch (r.kind) {
    case 'exam': {
      const pack = examById(r.country, r.exam);
      const exams = relatedExams(r.country, pack, r.lang).map((e) => examLink(r, e));
      out.heading = heading;
      out.faq = examFaq(pack, data.exam, data.mocks, r.lang);
      out.related = [exams.length && { label: t('relExams'), links: exams }, { label: t('relTools'), links: toolLinks(r, t, { ...data.tools, ca: data.ca, name: data.exam.name }) }].filter(Boolean);
      break;
    }
    case 'mock': {
      const guide = { href: pathFor({ ...r, kind: 'exam' }), name: t('relGuide', { exam: data.mock.exam.name }) };
      out.heading = heading;
      out.related = [{ label: '', links: [guide] }, { label: t('relTools'), links: toolLinks(r, t) }];
      break;
    }
    case 'set': {
      const s = setBySlug(r.country, r.set);
      out.usefulFor = usefulFor(r, s.exams, setUsers(r.country, s));
      const same = sameTopicSets(r.country, s, r.lang).map((x) => ({ href: pathFor({ kind: 'set', country: r.country, lang: r.lang, set: x.slug }), name: x.title }));
      // A later-stage set (RRB NTPC CBT 2) also links back to its stage's practice page and mock.
      const stage = s.stage ? stageLinks(r.country, s.exams[0], r.lang).find((x) => x.stage === s.stage) : null;
      const back = stage ? [{ href: stage.practice, name: t('stgRelPractice', { name: stage.name }) }, ...stage.mocks.map((m) => ({ href: m.href, name: t('stgRelMock', { name: stage.name, n: m.n }) }))] : [];
      out.related = [same.length && { label: t('relSameTopic'), links: same }, back.length && { label: '', links: back }].filter(Boolean);
      if (!out.related.length) delete out.related;
      break;
    }
    case 'weightage':
    case 'studyPlan': {
      const guide = { href: pathFor({ ...r, kind: 'exam' }), name: t('relGuide', { exam: data.exam.name }) };
      out.related = [{ label: '', links: [guide] }, { label: t('relTools'), links: toolLinks(r, t) }];
      break;
    }
    case 'stage': case 'stagePractice': case 'stageMock': {
      const s = data.stage;
      const own = [
        r.kind !== 'stage' && { href: s.links.guide, name: t('stgRelGuide', { name: s.name }) },
        r.kind !== 'stagePractice' && { href: s.links.practice, name: t('stgRelPractice', { name: s.name }) },
        ...s.links.mocks.filter((m) => r.kind !== 'stageMock' || m.n !== r.mock).map((m) => ({ href: m.href, name: t('stgRelMock', { name: s.name, n: m.n }) })),
        { href: s.links.exam, name: t('stgRelFirst', { exam: s.examName }) },
      ].filter(Boolean);
      out.heading = heading;
      out.related = [{ label: '', links: own }, { label: t('relTools'), links: toolLinks(r, t, { ca: true }) }];
      break;
    }
    case 'pet': case 'petChecker': {
      const l = data.links;
      const own = [
        r.kind === 'pet' ? { href: l.checker, name: t('petCkTitle', { exam: data.exam.name }) } : { href: l.guide, name: t('petGuideLink', { exam: data.exam.name }) },
        { href: l.exam, name: t('relGuide', { exam: data.exam.name }) },
        { href: l.standards.split('#')[0], name: t('stdTitle') },
        l.studyPlan && { href: l.studyPlan, name: t('spTitle', { exam: data.exam.name }) },
      ].filter(Boolean);
      out.related = [{ label: '', links: own }, { label: t('relTools'), links: toolLinks(r, t) }];
      break;
    }
    case 'notesTopic':
    case 'scienceTopic':
      out.usefulFor = usefulFor(r, data.topic.exams.map((e) => e.id));
      break;
    default:
  }
  return out;
}
