// Build time: the SEO additions to a page's data: breadcrumb trail, exam FAQ, "Related" links and the full "Useful for" exam list.
import { examById, setBySlug } from '../content/catalog.js';
import { makeT } from '../shared/i18n/i18n.js';
import { crumbsFor } from './crumbsData.js';
import { examFaq } from './examFaq.js';
import { pathFor } from './routes.js';
import { examLinks, examsUsing, relatedExams, sameTopicSets } from './relatedData.js';

const examLink = (r, e) => ({ href: pathFor({ kind: 'exam', country: r.country, lang: r.lang, exam: e.id }), name: e.name });
const page = (r, kind, name) => ({ href: pathFor({ kind, country: r.country, lang: r.lang }), name });

// Links to the free tools, for the "Related" block. marks: only when the marks calculator has this exam.
function toolLinks(r, t, marks) {
  return [page(r, 'daily', t('dailyTitle')), marks && page(r, 'marks', t('marksTitle')), page(r, 'typing', t('typingTitle')), page(r, 'practiceIndex', t('relPracticeAll')), page(r, 'notesIndex', t('relNotesAll'))].filter(Boolean);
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
      out.related = [exams.length && { label: t('relExams'), links: exams }, { label: t('relTools'), links: toolLinks(r, t, data.tools.marks) }].filter(Boolean);
      break;
    }
    case 'mock': {
      const guide = { href: pathFor({ ...r, kind: 'exam' }), name: t('relGuide', { exam: data.mock.exam.name }) };
      out.heading = heading;
      out.related = [{ label: '', links: [guide] }, { label: t('relTools'), links: toolLinks(r, t, false) }];
      break;
    }
    case 'set': {
      const s = setBySlug(r.country, r.set);
      out.usefulFor = usefulFor(r, s.exams);
      const same = sameTopicSets(r.country, s, r.lang).map((x) => ({ href: pathFor({ kind: 'set', country: r.country, lang: r.lang, set: x.slug }), name: x.title }));
      if (same.length) out.related = [{ label: t('relSameTopic'), links: same }];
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
