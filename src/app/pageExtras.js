// Build time: the SEO additions to a page's data: breadcrumb trail, exam FAQ, "Related" links and the full "Useful for" exam list.
import { examById, setBySlug } from '../content/catalog.js';
import { makeT } from '../shared/i18n/i18n.js';
import { crumbsFor } from './crumbsData.js';
import { examFaq } from './examFaq.js';
import { pathFor } from './routes.js';
import { examLinks, examsUsing, relatedExams, sameTopicSets } from './relatedData.js';
import { cutoffExams } from './cutoffData.js';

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
function usefulFor(r, ids) {
  const { list, more } = examLinks(examsUsing(r.country, ids), r.lang, 10);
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
      out.usefulFor = usefulFor(r, s.exams);
      const same = sameTopicSets(r.country, s, r.lang).map((x) => ({ href: pathFor({ kind: 'set', country: r.country, lang: r.lang, set: x.slug }), name: x.title }));
      if (same.length) out.related = [{ label: t('relSameTopic'), links: same }];
      break;
    }
    case 'weightage':
    case 'studyPlan': {
      const guide = { href: pathFor({ ...r, kind: 'exam' }), name: t('relGuide', { exam: data.exam.name }) };
      out.related = [{ label: '', links: [guide] }, { label: t('relTools'), links: toolLinks(r, t) }];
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
